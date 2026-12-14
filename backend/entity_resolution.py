import re
from typing import Dict, List, Any, Tuple, Optional
from rapidfuzz import fuzz, distance

HONORIFICS = [
    r"\bshri\b", r"\bsmt\b", r"\bmr\b", r"\bmrs\b", r"\bms\b", r"\bdr\b",
    r"\bbhai\b", r"\bdon\b", r"\bmaster\b", r"\bpandit\b", r"\bustad\b",
    r"\badv\b", r"\badvocate\b", r"\binspector\b", r"\bsi\b"
]

def clean_and_standardize_name(name: Optional[str]) -> str:
    """Canonicalize a person or organization name by stripping honorifics, punctuation, and extra whitespace."""
    if not name:
        return ""
    cleaned = str(name).strip()
    for h in HONORIFICS:
        cleaned = re.sub(h, "", cleaned, flags=re.IGNORECASE)
    # Remove excessive punctuation
    cleaned = re.sub(r"[^\w\s\-\']", " ", cleaned)
    # Normalize multiple spaces
    cleaned = " ".join(cleaned.split()).upper()
    return cleaned

def normalize_phone(phone: Optional[str]) -> Optional[str]:
    """Canonicalize Indian phone numbers to E.164 format (+91XXXXXXXXXX)."""
    if not phone:
        return None
    raw = str(phone).strip()
    digits = re.sub(r"\D", "", raw)
    if not digits:
        return None
    # Strip leading 0
    if digits.startswith("0"):
        digits = digits[1:]
    # If 12 digits starting with 91, format with +
    if len(digits) == 12 and digits.startswith("91"):
        return f"+{digits}"
    # If 10 digits (standard Indian mobile/landline with area code)
    if len(digits) == 10:
        return f"+91{digits}"
    # If 11 digits starting with 91
    if len(digits) == 11 and digits.startswith("9"):
        return f"+91{digits[1:]}"
    # Fallback to digits if outside standard
    return f"+{digits}"

def normalize_address(street: Optional[str], city: Optional[str], state: Optional[str], pincode: Optional[str]) -> str:
    """Canonicalize address components into a single standardized string."""
    parts = []
    if street:
        s = str(street).strip().title()
        s = re.sub(r"\bRd\b", "Road", s, flags=re.IGNORECASE)
        s = re.sub(r"\bSt\b", "Street", s, flags=re.IGNORECASE)
        s = re.sub(r"\bNag\b", "Nagar", s, flags=re.IGNORECASE)
        s = re.sub(r"\bCol\b", "Colony", s, flags=re.IGNORECASE)
        s = re.sub(r"\bApt\b", "Apartment", s, flags=re.IGNORECASE)
        parts.append(s)
    if city:
        parts.append(str(city).strip().title())
    if state:
        parts.append(str(state).strip().title())
    if pincode:
        pin = re.sub(r"\D", "", str(pincode))
        if pin:
            parts.append(pin)
    return ", ".join(parts)

def calculate_name_similarity(name1: str, name2: str) -> float:
    """Compute token sort ratio similarity between two standardized names (0.0 to 1.0)."""
    c1 = clean_and_standardize_name(name1)
    c2 = clean_and_standardize_name(name2)
    if not c1 or not c2:
        return 0.0
    if c1 == c2:
        return 1.0
    ratio = fuzz.token_sort_ratio(c1, c2) / 100.0
    return ratio

class EntityResolutionEngine:
    def __init__(self):
        # Maps raw_id -> canonical_id
        self.canonical_map: Dict[str, str] = {}
        # Stores resolution details for audit/explainability
        self.merge_audit_log: List[Dict[str, Any]] = []

    def resolve_people(self, people_records: List[Dict[str, Any]]) -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]]]:
        """
        Processes a list of raw people records and clusters matching entities.
        Identical phone number or National ID triggers deterministic merge.
        Fuzzy name similarity >= 0.85 with shared city/address merges with high confidence.
        """
        resolved_entities: Dict[str, Dict[str, Any]] = {}
        phone_index: Dict[str, str] = {}
        nid_index: Dict[str, str] = {}
        merges = []

        for p in people_records:
            pid = p.get("person_id") or p.get("id") or f"P_{len(resolved_entities)+1}"
            raw_name = p.get("name") or p.get("full_name") or "Unknown"
            clean_name = clean_and_standardize_name(raw_name)
            phone = normalize_phone(p.get("phone"))
            nid = p.get("national_id") or p.get("aadhaar")
            alias = clean_and_standardize_name(p.get("alias", ""))
            city = str(p.get("city", "")).strip().title()

            matched_canonical_id = None
            resolution_reason = None
            confidence = 1.0

            # 1. Exact National ID match
            if nid and nid in nid_index:
                matched_canonical_id = nid_index[nid]
                resolution_reason = f"Exact National ID / Aadhaar Match: {nid}"
                confidence = 0.99

            # 2. Exact Phone Number match
            elif phone and phone in phone_index:
                matched_canonical_id = phone_index[phone]
                resolution_reason = f"Identical E.164 Contact Number: {phone}"
                confidence = 0.98

            # 3. Fuzzy Name / Alias match with shared context
            else:
                for existing_id, existing in resolved_entities.items():
                    existing_name = existing["clean_name"]
                    existing_alias = existing.get("clean_alias", "")
                    
                    sim_name = calculate_name_similarity(clean_name, existing_name)
                    sim_alias = calculate_name_similarity(alias, existing_alias) if alias and existing_alias else 0.0
                    sim_cross = max(
                        calculate_name_similarity(clean_name, existing_alias) if existing_alias else 0.0,
                        calculate_name_similarity(alias, existing_name) if alias else 0.0
                    )
                    max_sim = max(sim_name, sim_alias, sim_cross)

                    if max_sim >= 0.88:
                        matched_canonical_id = existing_id
                        confidence = round(max_sim * 0.96, 2)
                        resolution_reason = f"Fuzzy Name/Alias Match ({int(confidence*100)}%): '{raw_name}' ~ '{existing['name']}'"
                        break
                    elif max_sim >= 0.82 and city and city == existing.get("city"):
                        matched_canonical_id = existing_id
                        confidence = round(max_sim * 0.94, 2)
                        resolution_reason = f"Fuzzy Name with Common Jurisdiction ({int(confidence*100)}%): '{raw_name}' in {city}"
                        break

            if matched_canonical_id:
                # Merge into existing canonical entity
                canonical = resolved_entities[matched_canonical_id]
                canonical["merged_ids"].append(pid)
                if alias and alias not in canonical["aliases"]:
                    canonical["aliases"].append(p.get("alias"))
                if phone and not canonical.get("phone"):
                    canonical["phone"] = phone
                if nid and not canonical.get("national_id"):
                    canonical["national_id"] = nid
                
                merge_info = {
                    "source_id": pid,
                    "target_id": matched_canonical_id,
                    "name": raw_name,
                    "matched_with": canonical["name"],
                    "confidence_pct": int(confidence * 100),
                    "badge": f"Confidence: {int(confidence * 100)}% (Automated Lead)",
                    "reason": resolution_reason
                }
                merges.append(merge_info)
                self.canonical_map[pid] = matched_canonical_id
            else:
                # Create new canonical entry
                resolved_entities[pid] = {
                    "person_id": pid,
                    "name": raw_name,
                    "clean_name": clean_name,
                    "alias": p.get("alias"),
                    "clean_alias": alias,
                    "aliases": [p.get("alias")] if p.get("alias") else [],
                    "phone": phone,
                    "national_id": nid,
                    "gender": p.get("gender"),
                    "age": p.get("age"),
                    "city": city,
                    "merged_ids": [pid],
                    "resolution_badge": "Verified Primary Entity"
                }
                self.canonical_map[pid] = pid
                if phone:
                    phone_index[phone] = pid
                if nid:
                    nid_index[nid] = pid

        self.merge_audit_log.extend(merges)
        return list(resolved_entities.values()), merges

    def get_canonical_id(self, raw_id: str) -> str:
        """Returns the canonical entity ID for any raw entity ID."""
        return self.canonical_map.get(raw_id, raw_id)
