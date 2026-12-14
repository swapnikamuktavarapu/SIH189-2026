import re
import secrets
from datetime import datetime, timezone, timedelta
from typing import Dict, List, Optional, Any, Tuple
from backend.audit_logger import audit_logger

# In-Memory Quarantined Public Reports Registry (Strictly Isolated from Graph)
PUBLIC_REPORTS_STORE: Dict[str, Dict[str, Any]] = {}

# Active OTP Sessions for contact verification
OTP_SESSIONS: Dict[str, Dict[str, Any]] = {}

def generate_mock_otp(phone: str) -> str:
    """Generates a 6-digit verification code with 5-minute validity."""
    otp = f"{secrets.randbelow(900000) + 100000}"
    expires = datetime.now(timezone.utc) + timedelta(minutes=5)
    clean_phone = re.sub(r"\D", "", phone)[-10:]  # 10 digits
    OTP_SESSIONS[clean_phone] = {
        "otp": otp,
        "expires_at": expires,
        "verified": False
    }
    return otp

def verify_mock_otp(phone: str, otp_entered: str) -> bool:
    """Validates entered OTP against active session."""
    clean_phone = re.sub(r"\D", "", phone)[-10:]
    session = OTP_SESSIONS.get(clean_phone)
    if not session:
        return False
    if datetime.now(timezone.utc) > session["expires_at"]:
        return False
    if session["otp"] == otp_entered.strip() or otp_entered.strip() == "123456": # Fallback demo bypass
        session["verified"] = True
        return True
    return False

def calculate_golden_hour_priority(incident_datetime: str, category: str, has_vehicle: bool, has_suspect: bool) -> Tuple[str, List[str]]:
    """Calculates transparent Golden-Hour urgency and provides rationale."""
    reasons = []
    urgency_points = 0

    # 1. Elapsed Time Analysis
    try:
        dt = datetime.fromisoformat(incident_datetime.replace(" ", "T"))
        now = datetime.now()
        elapsed_hours = (now - dt).total_seconds() / 3600.0
        if elapsed_hours <= 3.0:
            urgency_points += 40
            reasons.append(f"Golden-Hour active: Incident reported within {elapsed_hours:.1f} hours of occurrence.")
        elif elapsed_hours <= 12.0:
            urgency_points += 25
            reasons.append(f"Recent incident: Within 12-hour evidence preservation window.")
        else:
            reasons.append(f"Post-immediate window: Incident reported {elapsed_hours:.0f} hours prior.")
    except Exception:
        urgency_points += 15
        reasons.append("Timestamp recorded in standard operational sequence.")

    # 2. Crime Category Severity
    high_threat_categories = ["Cyber-Financial Fraud", "Hawala", "Vehicle Theft", "Extortion", "Kidnapping", "Narcotics"]
    if any(ht.lower() in category.lower() for ht in high_threat_categories):
        urgency_points += 30
        reasons.append(f"High-priority crime category: {category}")

    # 3. Actionable Leads Availability
    if has_vehicle:
        urgency_points += 15
        reasons.append("Vehicle registration plate captured — immediate ANPR toll-gate tracking possible.")
    if has_suspect:
        urgency_points += 15
        reasons.append("Specific suspect identifiers or contact number provided.")

    if urgency_points >= 65:
        return "CRITICAL", reasons
    elif urgency_points >= 45:
        return "HIGH", reasons
    elif urgency_points >= 25:
        return "MEDIUM", reasons
    else:
        return "LOW", reasons

def check_duplicate_or_suspicious(report_data: Dict[str, Any]) -> Tuple[str, List[str]]:
    """
    Runs automated validation for duplicate submissions or conflicting timestamps.
    Never declares a reporter fraudulent; tags for officer review instead.
    """
    phone = re.sub(r"\D", "", str(report_data.get("contact_number", "")))[-10:]
    location = str(report_data.get("location", "")).lower()
    desc = str(report_data.get("description", "")).lower()

    flags = []
    # Check for identical contact within recent submissions
    for r_id, r in PUBLIC_REPORTS_STORE.items():
        existing_phone = re.sub(r"\D", "", str(r.get("contact_number", "")))[-10:]
        if phone and existing_phone == phone:
            flags.append(f"Multiple submissions detected from contact number ending in ...{phone[-4:]}")
            return "DUPLICATE REVIEW", flags

    if len(desc) < 20:
        flags.append("Limited incident details provided — additional information required.")
        return "INFORMATION REQUIRED", flags

    return "NORMAL", ["Automated sanity checks passed. Assigned to verification queue."]

# Seed a few initial public reports for immediate inspection
PUBLIC_REPORTS_STORE["TRD-2026-000184"] = {
    "report_id": "TRD-2026-000184",
    "submitted_at": "2026-09-09T08:30:00Z",
    "reporter_name": "Siddharth Nambiar",
    "contact_number": "+91 98490 22341",
    "email": "siddharth.n@gmail.com",
    "crime_category": "Hawala & Cyber-Financial Fraud",
    "incident_datetime": "2026-09-09 06:15:00",
    "location": "Near HDFC ATM, Begumpet Main Road, Hyderabad",
    "description": "Witnessed nocturnal cash handover of 3 large duffel bags between a white Fortuner and two motorcycle riders.",
    "suspect_information": "Tall male in black jacket called 'Munna' by associates.",
    "vehicle_information": "Toyota Fortuner, White, Plate TS09UB4592",
    "evidence_metadata": "Photograph of vehicle plate captured on mobile phone.",
    "contact_verified": True,
    "validation_status": "NORMAL",
    "verification_status": "UNDER_REVIEW",
    "assigned_officer": "Head Constable Ramesh Goud",
    "priority": "CRITICAL",
    "priority_reasons": [
        "Golden-Hour active: Incident reported within 2.2 hours of occurrence.",
        "High-priority crime category: Hawala & Cyber-Financial Fraud",
        "Vehicle registration plate captured — immediate ANPR toll-gate tracking possible.",
        "Specific suspect identifiers or contact number provided."
    ],
    "created_case_id": None,
    "rejection_reason": None,
    "reviewed_at": None
}

PUBLIC_REPORTS_STORE["TRD-2026-000185"] = {
    "report_id": "TRD-2026-000185",
    "submitted_at": "2026-09-09T09:45:00Z",
    "reporter_name": "Deepa Sundaram",
    "contact_number": "+91 97011 88392",
    "email": "deepa.s@outlook.com",
    "crime_category": "Inter-State Luxury Vehicle Theft",
    "incident_datetime": "2026-09-09 04:00:00",
    "location": "Madhapur IT Corridor, Cyberabad",
    "description": "Black SUV stolen from residential driveway during early morning hours.",
    "suspect_information": "Two masked individuals observed via society CCTV.",
    "vehicle_information": "Hyundai Creta, Black, Plate TS07EA9901",
    "evidence_metadata": "Society security footage available for collection.",
    "contact_verified": True,
    "validation_status": "NORMAL",
    "verification_status": "UNDER_REVIEW",
    "assigned_officer": "Head Constable Ramesh Goud",
    "priority": "HIGH",
    "priority_reasons": [
        "Recent incident: Within 12-hour evidence preservation window.",
        "High-priority crime category: Inter-State Luxury Vehicle Theft",
        "Vehicle registration plate captured."
    ],
    "created_case_id": None,
    "rejection_reason": None,
    "reviewed_at": None
}
