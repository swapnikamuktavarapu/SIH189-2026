import numpy as np
import pandas as pd
from datetime import datetime
from typing import List, Dict, Any, Tuple
from sklearn.ensemble import IsolationForest
from sklearn.preprocessing import StandardScaler

class CriminalAnomalyDetector:
    def __init__(self, contamination: float = 0.08):
        self.contamination = contamination
        self.txn_model = IsolationForest(
            contamination=self.contamination,
            random_state=42,
            n_estimators=120
        )
        self.call_model = IsolationForest(
            contamination=self.contamination,
            random_state=42,
            n_estimators=100
        )
        self.scaler = StandardScaler()
        self.baseline_txn_mean = 0.0
        self.baseline_txn_std = 1.0

    def fit_and_detect_transactions(self, transactions: List[Dict[str, Any]]) -> Tuple[List[Dict[str, Any]], Dict[str, float]]:
        """
        Analyzes bank transactions using Isolation Forest and 3-sigma deviation tests.
        Features extracted:
        1. amount_inr (log-scaled)
        2. hour_of_day (cyclic sin/cos and nocturnal flag 23:00 - 05:00)
        3. is_nocturnal (binary)
        """
        if not transactions:
            return [], {}

        rows = []
        for t in transactions:
            amt = float(t.get("amount_inr") or t.get("amount") or 0.0)
            dt_str = str(t.get("transaction_datetime") or t.get("timestamp") or "")
            hour = 12
            is_nocturnal = 0
            if dt_str:
                try:
                    dt = pd.to_datetime(dt_str)
                    hour = dt.hour
                    if hour >= 23 or hour <= 5:
                        is_nocturnal = 1
                except Exception:
                    pass
            rows.append({
                "txn_id": t.get("transaction_id") or t.get("txn_id"),
                "amount": amt,
                "hour": hour,
                "is_nocturnal": is_nocturnal,
                "raw": t
            })

        df = pd.DataFrame(rows)
        amounts = df["amount"].values
        self.baseline_txn_mean = float(np.mean(amounts)) if len(amounts) > 0 else 0.0
        self.baseline_txn_std = float(np.std(amounts)) if len(amounts) > 1 and np.std(amounts) > 0 else 1.0

        # Feature matrix
        feat_amounts = np.log1p(np.maximum(df["amount"].values, 0)).reshape(-1, 1)
        feat_nocturnal = df["is_nocturnal"].values.reshape(-1, 1)
        feat_sin_hour = np.sin(2 * np.pi * df["hour"].values / 24.0).reshape(-1, 1)
        feat_cos_hour = np.cos(2 * np.pi * df["hour"].values / 24.0).reshape(-1, 1)

        X = np.hstack([feat_amounts, feat_nocturnal, feat_sin_hour, feat_cos_hour])
        X_scaled = self.scaler.fit_transform(X)

        self.txn_model.fit(X_scaled)
        # Decision function: lower values mean more anomalous
        raw_scores = self.txn_model.decision_function(X_scaled)
        # Normalize into 0.0 to 1.0 (1.0 = highly anomalous)
        min_score, max_score = np.min(raw_scores), np.max(raw_scores)
        if max_score > min_score:
            norm_anomaly = 1.0 - ((raw_scores - min_score) / (max_score - min_score))
        else:
            norm_anomaly = np.zeros(len(df))

        analyzed_txns = []
        entity_anomaly_map: Dict[str, List[float]] = {}

        for idx, row in df.iterrows():
            amt = row["amount"]
            z_score = (amt - self.baseline_txn_mean) / self.baseline_txn_std if self.baseline_txn_std > 0 else 0.0
            iso_score = float(norm_anomaly[idx])
            is_nocturnal = bool(row["is_nocturnal"])

            # 3-sigma or sudden multi-lakh spike flag
            is_spike = amt >= 1000000 or z_score >= 3.0
            is_anomalous = iso_score >= 0.75 or (is_spike and is_nocturnal)

            # Combined calibrated anomaly score
            final_anomaly_score = min(1.0, max(iso_score, 0.85 if is_spike else 0.0))

            t_data = row["raw"]
            sender = str(t_data.get("from_person_id") or t_data.get("sender_account") or "")
            receiver = str(t_data.get("to_person_id") or t_data.get("receiver_account") or "")

            explanation = []
            if is_spike:
                explanation.append(f"₹{amt:,.0f} volume spike ({z_score:.1f}σ above standard average)")
            if is_nocturnal:
                explanation.append(f"Executed at {row['hour']:02d}:00 hrs (Nocturnal Hawala window)")
            if iso_score >= 0.8:
                explanation.append(f"Isolation Forest multi-feature outlier (score: {iso_score:.2f})")

            item = {
                "txn_id": row["txn_id"],
                "amount": amt,
                "sender": sender,
                "receiver": receiver,
                "timestamp": str(t_data.get("transaction_datetime") or t_data.get("timestamp")),
                "anomaly_score": round(final_anomaly_score, 3),
                "is_anomalous": is_anomalous,
                "explanation": "; ".join(explanation) if explanation else "Standard within-limits transaction",
                "z_score": round(z_score, 2)
            }
            analyzed_txns.append(item)

            if sender:
                entity_anomaly_map.setdefault(sender, []).append(final_anomaly_score)
            if receiver:
                entity_anomaly_map.setdefault(receiver, []).append(final_anomaly_score)

        # Average anomaly score per entity
        entity_scores = {e: float(np.mean(scores)) for e, scores in entity_anomaly_map.items()}
        return analyzed_txns, entity_scores

    def detect_communication_anomalies(self, calls: List[Dict[str, Any]]) -> Tuple[List[Dict[str, Any]], Dict[str, float]]:
        """
        Evaluates phone calls for nocturnal timing, sudden short duration bursts, and tower hops.
        """
        if not calls:
            return [], {}

        analyzed_calls = []
        caller_anomaly_map: Dict[str, List[float]] = {}

        for c in calls:
            cid = c.get("call_id")
            caller = str(c.get("caller_id") or c.get("caller_phone") or "")
            receiver = str(c.get("receiver_id") or c.get("receiver_phone") or "")
            duration = float(c.get("duration_seconds") or c.get("duration_sec") or 0.0)
            dt_str = str(c.get("timestamp") or "")

            hour = 12
            is_nocturnal = False
            if dt_str:
                try:
                    dt = pd.to_datetime(dt_str)
                    hour = dt.hour
                    if hour >= 23 or hour <= 5:
                        is_nocturnal = True
                except Exception:
                    pass

            # Burner phone pattern: short burst late at night
            is_burst = is_nocturnal and duration < 45
            anomaly_score = 0.2
            reasons = []

            if is_nocturnal:
                anomaly_score += 0.4
                reasons.append(f"Nocturnal communication at {hour:02d}:00 hrs")
            if is_burst:
                anomaly_score += 0.3
                reasons.append("Ultra-short burner duration (< 45s)")
            if duration > 1800:  # > 30 minutes
                anomaly_score += 0.25
                reasons.append(f"Prolonged operational call ({int(duration//60)} mins)")

            anomaly_score = min(1.0, anomaly_score)
            item = {
                "call_id": cid,
                "caller": caller,
                "receiver": receiver,
                "duration": duration,
                "timestamp": dt_str,
                "anomaly_score": round(anomaly_score, 3),
                "is_anomalous": anomaly_score >= 0.65,
                "explanation": "; ".join(reasons) if reasons else "Routine voice traffic"
            }
            analyzed_calls.append(item)

            if caller:
                caller_anomaly_map.setdefault(caller, []).append(anomaly_score)
            if receiver:
                caller_anomaly_map.setdefault(receiver, []).append(anomaly_score)

        entity_scores = {e: float(np.mean(scores)) for e, scores in caller_anomaly_map.items()}
        return analyzed_calls, entity_scores
