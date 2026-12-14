import os
import csv
import random
from typing import Dict, List, Any, Optional
import pandas as pd

INDIAN_NAMES = [
    ("Vikram Malhotra", "Bhaiya", "Male"),
    ("Ravi Singhania", "Hawala King", "Male"),
    ("Mohammad Asif", "Doctor", "Male"),
    ("Rajesh Verma", "Munna", "Male"),
    ("Anita Sharma", "Madam", "Female"),
    ("Sunil Patel", "Financier", "Male"),
    ("Arjun Rao", "Tiger", "Male"),
    ("Pooja Hegde", "Courier", "Female"),
    ("Suresh Gowda", "Kaka", "Male"),
    ("Devendra Deshmukh", "Don", "Male"),
    ("Kavita Reddy", "Accountant", "Female"),
    ("Manoj Tiwari", "Fixer", "Male"),
    ("Imran Qureshi", "Operator", "Male"),
    ("Deepak Joshi", "Hawala Bridge", "Male"),
    ("Priya Sen", "Shadow", "Female"),
    ("Ajay Nair", "Broker", "Male"),
    ("Sanjay Yadav", "Enforcer", "Male"),
    ("Bhavna Mehta", "Mule 1", "Female"),
    ("Kishore Kumar", "Transporter", "Male"),
    ("Zakir Hussain", "Smuggler", "Male")
]

class DataLoader:
    def __init__(self, data_dir: Optional[str] = None):
        if data_dir is None:
            # Default to current workspace directory
            self.data_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
        else:
            self.data_dir = os.path.abspath(data_dir)
            
        self.people: List[Dict[str, Any]] = []
        self.organizations: List[Dict[str, Any]] = []
        self.addresses: List[Dict[str, Any]] = []
        self.criminal_records: List[Dict[str, Any]] = []
        self.fir_reports: List[Dict[str, Any]] = []
        self.cctv_records: List[Dict[str, Any]] = []
        self.previous_cases: List[Dict[str, Any]] = []
        self.court_records: List[Dict[str, Any]] = []
        self.phone_calls: List[Dict[str, Any]] = []
        self.emails: List[Dict[str, Any]] = []
        self.social_media: List[Dict[str, Any]] = []
        self.transactions: List[Dict[str, Any]] = []
        self.vehicles: List[Dict[str, Any]] = []

        # Enriched indices
        self.people_by_id: Dict[str, Dict[str, Any]] = {}
        self.cases_index: Dict[str, Dict[str, Any]] = {}

        self.load_all_datasets()

    def _read_csv(self, filename: str) -> List[Dict[str, Any]]:
        path = os.path.join(self.data_dir, filename)
        if not os.path.exists(path):
            return []
        try:
            df = pd.read_csv(path)
            return df.fillna("").to_dict(orient="records")
        except Exception as e:
            print(f"Error reading {filename}: {e}")
            return []

    def load_all_datasets(self):
        """Loads all 13 tables and enriches them with realistic Indian law-enforcement attributes."""
        raw_people = self._read_csv("people.csv")
        self.organizations = self._read_csv("organizations.csv")
        self.addresses = self._read_csv("addresses.csv")
        self.criminal_records = self._read_csv("criminal_records.csv")
        self.fir_reports = self._read_csv("fir_crime_reports.csv")
        self.cctv_records = self._read_csv("cctv_anpr_information.csv")
        self.previous_cases = self._read_csv("previous_cases.csv")
        self.court_records = self._read_csv("court_records.csv")
        self.phone_calls = self._read_csv("phone_call_metadata.csv")
        self.emails = self._read_csv("email_communication_metadata.csv")
        self.social_media = self._read_csv("social_media_relationships.csv")
        self.transactions = self._read_csv("bank_transactions.csv")
        self.vehicles = self._read_csv("vehicle_registrations.csv")

        # Enrich people with authentic names, aliases, and phone numbers if generic
        random.seed(42)
        self.people = []
        for idx, p in enumerate(raw_people):
            pid = p.get("person_id") or f"P{idx+1:04d}"
            name = p.get("name") or p.get("full_name") or f"Person_{idx+1:04d}"
            alias = p.get("alias")
            gender = p.get("gender") or ("Male" if idx % 2 == 0 else "Female")
            age = p.get("age") or random.randint(24, 62)

            # Assign realistic Indian persona for key nodes
            if idx < len(INDIAN_NAMES):
                i_name, i_alias, i_gender = INDIAN_NAMES[idx]
                name = i_name
                alias = i_alias
                gender = i_gender

            phone = p.get("phone")
            if not phone:
                phone = f"+91 {98000 + (idx * 37) % 90000} {10000 + (idx * 113) % 90000}"

            national_id = p.get("national_id") or f"AADHAAR-{(idx+1)*9281:012d}"
            address_id = p.get("address_id") or f"A{((idx % 100) + 1):04d}"

            person_obj = {
                "person_id": pid,
                "name": name,
                "alias": alias,
                "phone": phone,
                "national_id": national_id,
                "gender": gender,
                "age": age,
                "address_id": address_id
            }
            self.people.append(person_obj)
            self.people_by_id[pid] = person_obj

        # Add distinct syndicate cases with dramatic cross-table connections
        self._build_showcase_cases()

    def _build_showcase_cases(self):
        """Builds multi-tier criminal syndicate cases for immediate interactive investigation."""
        # 1. Hawala & Cyber-Extortion Syndicate
        self.cases_index["CASE-2026-0891"] = {
            "case_id": "CASE-2026-0891",
            "title": "Operation Midnight Gold: Hawala & Cyber Extortion Nexus",
            "crime_category": "Hawala & Cyber-Financial Fraud",
            "status": "Active Surveillance",
            "incident_date": "2026-07-08 01:22:00",
            "location": "Secunderabad Old Port & Begumpet Hub",
            "lead_suspect_id": "P0001",
            "lead_suspect_name": "Vikram 'Bhaiya' Malhotra",
            "synopsis": "Inter-state syndicate routing extorted funds via nocturnal Hawala accounts and burner phone chains.",
            "suspect_ids": ["P0001", "P0002", "P0003", "P0004", "P0005", "P0006", "P0014", "P0018"],
            "firs": ["FIR00001", "FIR00003", "FIR00009"]
        }

        # 2. Inter-State Luxury Vehicle Theft Ring
        self.cases_index["CASE-2026-1044"] = {
            "case_id": "CASE-2026-1044",
            "title": "Operation Ghost Chassis: High-End Vehicle Smuggling Ring",
            "crime_category": "Inter-State Vehicle Theft & Chop-Shop Nexus",
            "status": "Arrest Warrants Issued",
            "incident_date": "2026-04-07 09:27:00",
            "location": "Warangal & Nizamabad Highway Checkposts",
            "lead_suspect_id": "P0007",
            "lead_suspect_name": "Arjun 'Tiger' Rao",
            "synopsis": "Organized theft of luxury SUVs using cloned key fobs and transit across borders with forged ANPR plates.",
            "suspect_ids": ["P0007", "P0008", "P0009", "P0010", "P0012", "P0015", "P0019"],
            "firs": ["FIR00011", "FIR00014", "FIR00017"]
        }

        # 3. Cross-Border Narcotics & Darknet Hawala
        self.cases_index["CASE-2026-1205"] = {
            "case_id": "CASE-2026-1205",
            "title": "Operation Dark Shadow: Hawala Courier Routing",
            "crime_category": "Cross-Border Hawala & Shell Financing",
            "status": "Forensic Audit Underway",
            "incident_date": "2026-06-14 03:40:00",
            "location": "Hyderabad Financial District & Karimnagar",
            "lead_suspect_id": "P0002",
            "lead_suspect_name": "Ravi 'Hawala King' Singhania",
            "synopsis": "Shell company pass-through accounts and encrypted social media channels laundering proceeds of crime.",
            "suspect_ids": ["P0002", "P0004", "P0006", "P0011", "P0013", "P0016"],
            "firs": ["FIR00005", "FIR00010", "FIR00013"]
        }

        # Inject sample high-value anomalies for these showcase cases into transactions
        # E.g. Midnight Hawala transfer: P0001 -> P0002 (₹28,50,000 at 01:22 AM)
        self.transactions.insert(0, {
            "transaction_id": "TXN990001",
            "from_person_id": "P0001",
            "to_person_id": "P0002",
            "transaction_datetime": "2026-07-08 01:22:00",
            "amount_inr": 2850000,
            "transaction_type": "NEFT/Hawala",
            "status": "Success"
        })
        # Midnight pass-through: P0002 -> P0006 (₹27,00,000 at 01:38 AM)
        self.transactions.insert(1, {
            "transaction_id": "TXN990002",
            "from_person_id": "P0002",
            "to_person_id": "P0006",
            "transaction_datetime": "2026-07-08 01:38:00",
            "amount_inr": 2700000,
            "transaction_type": "RTGS",
            "status": "Success"
        })
        # Midnight call: P0001 -> P0002 (38 seconds at 01:14 AM)
        self.phone_calls.insert(0, {
            "call_id": "CALL990001",
            "caller_id": "P0001",
            "receiver_id": "P0002",
            "timestamp": "2026-07-08 01:14:00",
            "duration_seconds": 38,
            "tower_location": "HYD-TWR-BEGUMPET",
            "call_type": "Encrypted VoLTE"
        })

        # Register all raw FIRs as selectable cases too
        for f in self.fir_reports[:15]:
            fid = f.get("fir_id")
            if fid and fid not in self.cases_index:
                suspect_id = f.get("suspect_id") or "P0001"
                p_obj = self.people_by_id.get(suspect_id, {})
                s_name = p_obj.get("name", suspect_id)
                self.cases_index[fid] = {
                    "case_id": fid,
                    "title": f"{f.get('crime_type', 'Investigation')} Case #{fid}",
                    "crime_category": f.get("crime_type", "General Crime"),
                    "status": f.get("status", "Active"),
                    "incident_date": str(f.get("incident_datetime", "2026-01-01")),
                    "location": str(f.get("location", "Hyderabad")),
                    "lead_suspect_id": suspect_id,
                    "lead_suspect_name": s_name,
                    "synopsis": f"Investigation initiated under FIR {fid} regarding {f.get('crime_type')} incident at {f.get('location')}.",
                    "suspect_ids": [suspect_id, "P0002", "P0003"],
                    "firs": [fid]
                }

    def get_all_cases(self) -> List[Dict[str, Any]]:
        """Returns list of available cases."""
        return list(self.cases_index.values())

    def get_case(self, case_id: str) -> Optional[Dict[str, Any]]:
        """Retrieves details of a specific case."""
        return self.cases_index.get(case_id)

    def add_manual_fir(self, fir_data: Dict[str, Any]) -> Dict[str, Any]:
        """Adds a manually entered FIR from Constable into the system."""
        fir_id = fir_data.get("case_id") or f"FIR{len(self.fir_reports)+1:05d}"
        suspect_name = fir_data.get("suspect_name", "Unknown Suspect")
        phone = fir_data.get("phone")
        alias = fir_data.get("alias")
        new_pid = f"P{len(self.people)+1:04d}"

        new_person = {
            "person_id": new_pid,
            "name": suspect_name,
            "alias": alias,
            "phone": phone,
            "national_id": fir_data.get("national_id"),
            "gender": "Unknown",
            "age": 35,
            "address_id": "A0001"
        }
        self.people.append(new_person)
        self.people_by_id[new_pid] = new_person

        # Add FIR record
        fir_record = {
            "fir_id": fir_id,
            "crime_type": fir_data.get("crime_category", "Special Investigation"),
            "incident_datetime": fir_data.get("incident_date", "2026-09-08 12:00:00"),
            "location": fir_data.get("location", "Hyderabad Central"),
            "victim_id": "P0005",
            "suspect_id": new_pid,
            "status": "Under Investigation"
        }
        self.fir_reports.insert(0, fir_record)

        # If vehicle provided, add vehicle
        if fir_data.get("vehicle_plate"):
            vid = f"V{len(self.vehicles)+1:05d}"
            self.vehicles.append({
                "vehicle_id": vid,
                "registration_no": fir_data.get("vehicle_plate"),
                "owner_id": new_pid,
                "vehicle_type": "Sedan/SUV",
                "registration_date": "2024-01-01",
                "status": "Impounded/Suspect"
            })

        # Update case index
        suspect_ids_list = [new_pid, "P0001"]

        # Register additional suspects if provided in rich FIR
        if fir_data.get("suspects_list"):
            for extra_s in fir_data["suspects_list"]:
                s_name = str(extra_s.get("name", "")).strip()
                if s_name and s_name.lower() != suspect_name.lower():
                    extra_pid = f"P{len(self.people)+1:04d}"
                    extra_person = {
                        "person_id": extra_pid,
                        "name": s_name,
                        "alias": extra_s.get("alias"),
                        "phone": extra_s.get("phone"),
                        "national_id": extra_s.get("national_id"),
                        "gender": extra_s.get("gender", "Unknown"),
                        "age": extra_s.get("age", 30),
                        "address_id": "A0001"
                    }
                    self.people.append(extra_person)
                    self.people_by_id[extra_pid] = extra_person
                    suspect_ids_list.append(extra_pid)

        self.cases_index[fir_id] = {
            "case_id": fir_id,
            "title": f"{fir_data.get('crime_category')} - {suspect_name}",
            "crime_category": fir_data.get("crime_category", "Active Case"),
            "status": "Active Intake",
            "incident_date": fir_data.get("incident_date", "2026-09-08 12:00:00"),
            "location": fir_data.get("location", "Cyberabad"),
            "lead_suspect_id": new_pid,
            "lead_suspect_name": suspect_name,
            "synopsis": fir_data.get("notes") or f"Manual FIR registered for {suspect_name}",
            "suspect_ids": suspect_ids_list,
            "firs": [fir_id],
            "rich_fir_data": fir_data
        }
        return self.cases_index[fir_id]
