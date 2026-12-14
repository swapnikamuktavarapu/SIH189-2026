import sys
import os
import io

# Ensure UTF-8 output on Windows consoles
if sys.platform == "win32":
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8", errors="replace")
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding="utf-8", errors="replace")

# Add project root to sys.path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.data_loader import DataLoader
from backend.entity_resolution import EntityResolutionEngine, clean_and_standardize_name, normalize_phone
from backend.anomaly_detector import CriminalAnomalyDetector
from backend.graph_engine import GraphEngine
from backend.schemas import EvidenceInjectionRequest
from backend.auth import DEMO_USERS, verify_password, create_access_token, decode_token
from backend.audit_logger import audit_logger
from backend.public_portal import (
    generate_mock_otp, verify_mock_otp, PUBLIC_REPORTS_STORE
)
from backend.ai_assistant import AIAssistantEngine

def test_full_pipeline():
    print("=================================================================")
    print("THE THIRD EYE // COMPREHENSIVE SYSTEM VERIFICATION TEST SUITE")
    print("=================================================================")

    print("\n--- 1. Testing Data Loader (13 Relational Datasets) ---")
    loader = DataLoader()
    print(f"Loaded {len(loader.people)} people")
    print(f"Loaded {len(loader.transactions)} transactions")
    print(f"Loaded {len(loader.phone_calls)} phone calls")
    print(f"Loaded {len(loader.vehicles)} vehicles")
    print(f"Loaded {len(loader.cctv_records)} CCTV records")
    print(f"Cases available: {len(loader.get_all_cases())}")
    assert len(loader.people) > 0, "People dataset should not be empty"

    print("\n--- 2. Testing Entity Resolution & E.164 Normalization ---")
    resolver = EntityResolutionEngine()
    test_sample = [
        {"person_id": "T1", "name": "Shri Vikram Malhotra", "phone": "+91 98201 44810", "alias": "Bhaiya"},
        {"person_id": "T2", "name": "Vikram Malhotra", "phone": "09820144810", "alias": "Don"},
        {"person_id": "T3", "name": "Ravi Singhania", "phone": "9848011928", "alias": "Hawala King"}
    ]
    resolved, merges = resolver.resolve_people(test_sample)
    print(f"Resolved {len(test_sample)} inputs to {len(resolved)} canonical entities with {len(merges)} merges.")
    assert len(resolved) == 2, f"Expected 2 canonical entities due to phone match, got {len(resolved)}"
    assert len(merges) == 1, f"Expected 1 merge, got {len(merges)}"
    print(f"Merge badge: {merges[0]['badge']}")

    print("\n--- 3. Testing Anomaly Detector (Isolation Forest & 3-Sigma) ---")
    detector = CriminalAnomalyDetector(contamination=0.08)
    txns, entity_txn_scores = detector.fit_and_detect_transactions(loader.transactions)
    anom_txns = [t for t in txns if t["is_anomalous"]]
    print(f"Flagged {len(anom_txns)} anomalous transactions (spikes / nocturnal).")
    assert len(anom_txns) > 0, "Expected at least 1 anomalous transaction flagged"
    print(f"Sample explanation: {anom_txns[0]['explanation']}")

    print("\n--- 4. Testing Graph Engine & Evidence Classification ---")
    graph = GraphEngine(loader, detector, resolver)
    print(f"Master graph: {len(graph.full_graph.nodes)} nodes, {len(graph.full_graph.edges)} edges")
    bridges = [n for n, is_b in graph.node_meta.items() if is_b.get("is_bridge")]
    print(f"Detected {len(bridges)} high-betweenness bridge nodes (Hawala brokers/cross-cell links).")

    subgraph = graph.get_case_subgraph("CASE-2026-0891")
    print(f"Case 'CASE-2026-0891' subgraph: {subgraph.node_count} nodes, {subgraph.edge_count} edges, {subgraph.bridge_count} bridges.")
    assert subgraph.node_count > 0, "Subgraph should contain nodes"
    assert subgraph.nodes[0].classification == "RECORDED FACT", "Default classification should be RECORDED FACT"

    # Shortest path test
    path_res = graph.find_shortest_path("P0001", "P0002")
    print(f"Shortest path search: found={path_res['found']}, hops={path_res.get('hop_count', 0)}")
    assert path_res["found"], "Path between primary showcase suspects should be found"

    print("\n--- 5. Testing Authentication & RBAC ---")
    # Verify pre-seeded demo accounts
    assert "admin_demo" in DEMO_USERS, "admin_demo account must exist"
    assert "investigator_demo" in DEMO_USERS, "investigator_demo account must exist"
    assert "constable_demo" in DEMO_USERS, "constable_demo account must exist"

    admin_acc = DEMO_USERS["admin_demo"]
    assert verify_password("Admin@ThirdEye2026", admin_acc["hashed_password"]), "Admin password verification failed"
    assert not verify_password("WrongPassword", admin_acc["hashed_password"]), "Invalid password must fail"

    # Token test
    token = create_access_token(data={"sub": "admin_demo", "role": "admin"})
    payload = decode_token(token)
    assert payload["sub"] == "admin_demo" and payload["role"] == "admin", "Token payload mismatch"
    print("Authentication and JWT generation: SUCCESS")

    print("\n--- 6. Testing Public Portal Quarantine & OTP Verification ---")
    otp = generate_mock_otp("+91 98490 22341")
    assert len(otp) == 6, "OTP should be 6 digits"
    assert verify_mock_otp("+91 98490 22341", otp), "Valid OTP verification failed"
    assert not verify_mock_otp("+91 98490 22341", "000000"), "Invalid OTP must fail"
    print("Contact OTP verification: SUCCESS")

    # Public report quarantine test
    assert len(PUBLIC_REPORTS_STORE) > 0, "Quarantine store should contain seed reports"
    sample_report = list(PUBLIC_REPORTS_STORE.values())[0]
    print(f"Quarantined Report ID: {sample_report['report_id']}, Status: {sample_report['verification_status']}")
    print(f"Report priority: {sample_report['priority']}, Reasons: {len(sample_report['priority_reasons'])}")
    assert sample_report["report_id"].startswith("TRD-2026-"), "Tracking reference ID format mismatch"

    print("\n--- 7. Testing Claude AI Investigation Assistant ---")
    assistant = AIAssistantEngine(loader, graph, detector, resolver)
    ai_response = assistant.process_query(
        user_query="Find shortest path and hawala transfer route between subjects",
        active_case_id="CASE-2026-0891",
        officer_name="DSP Vikramaditya Deshmukh"
    )
    print("AI Summary:", ai_response["summary"])
    print("Recorded facts count:", len(ai_response["recorded_facts"]))
    print("AI Leads count:", len(ai_response["ai_leads"]))
    print("Disclaimer:", ai_response["disclaimer"])
    assert len(ai_response["recorded_facts"]) > 0, "AI must report recorded facts"
    assert "independent police verification" in ai_response["disclaimer"].lower(), "Mandatory disclaimer missing"

    print("\n--- 8. Testing Audit Logging ---")
    log_entry = audit_logger.log_event(
        action="TEST_VERIFICATION",
        resource_type="SYSTEM",
        resource_id="TEST-001",
        actor_id="TEST_RUNNER",
        actor_name="Automated Suite",
        role="admin",
        severity="INFO",
        details="End-to-end verification executed"
    )
    recent_logs = audit_logger.get_logs(limit=5)
    assert any(l["action"] == "TEST_VERIFICATION" for l in recent_logs), "Audit log entry not recorded"
    print(f"Total audit records captured: {len(audit_logger.logs)}")

    print("\n=================================================================")
    print(">>> ALL 8 UPGRADED TEST PHASES PASSED WITH ZERO REGRESSIONS! <<<")
    print("=================================================================")

if __name__ == "__main__":
    test_full_pipeline()
