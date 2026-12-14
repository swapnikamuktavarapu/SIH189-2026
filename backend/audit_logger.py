from datetime import datetime, timezone
from typing import Dict, List, Optional, Any
import secrets

class AuditLogger:
    def __init__(self):
        self.logs: List[Dict[str, Any]] = [
            {
                "log_id": "AUD-2026-0001",
                "timestamp": "2026-09-08T08:15:22Z",
                "actor_id": "USR-001",
                "actor_name": "SP R. K. Sharma, IPS",
                "role": "admin",
                "action": "LOGIN_SUCCESS",
                "resource_type": "AUTH",
                "resource_id": "SESSION-INIT",
                "severity": "INFO",
                "details": "Authenticated via secure workstation terminal",
                "ip_address": "10.24.110.5"
            },
            {
                "log_id": "AUD-2026-0002",
                "timestamp": "2026-09-08T09:30:11Z",
                "actor_id": "USR-002",
                "actor_name": "DSP Vikramaditya Deshmukh",
                "role": "investigator",
                "action": "GRAPH_QUERY",
                "resource_type": "CASE",
                "resource_id": "CASE-2026-0891",
                "severity": "INFO",
                "details": "Executed 2-hop Hawala syndicate centrality query",
                "ip_address": "10.24.110.18"
            },
            {
                "log_id": "AUD-2026-0003",
                "timestamp": "2026-09-08T10:14:45Z",
                "actor_id": "USR-003",
                "actor_name": "Head Constable Ramesh Goud",
                "role": "constable",
                "action": "FIR_CREATED",
                "resource_type": "FIR",
                "resource_id": "FIR-2026-1044",
                "severity": "INFO",
                "details": "Registered inter-state vehicle theft lead with verified plate",
                "ip_address": "10.24.112.4"
            }
        ]

    def log_event(
        self,
        action: str,
        resource_type: str,
        resource_id: str,
        actor_id: str = "SYSTEM",
        actor_name: str = "Automated Core",
        role: str = "system",
        severity: str = "INFO",
        details: str = "",
        ip_address: str = "127.0.0.1"
    ) -> Dict[str, Any]:
        """Appends an immutable audit record to the system log."""
        log_entry = {
            "log_id": f"AUD-2026-{len(self.logs)+1:04d}",
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "actor_id": actor_id,
            "actor_name": actor_name,
            "role": role,
            "action": action,
            "resource_type": resource_type,
            "resource_id": resource_id,
            "severity": severity,
            "details": details,
            "ip_address": ip_address
        }
        self.logs.insert(0, log_entry)  # newest first
        return log_entry

    def get_logs(
        self,
        action: Optional[str] = None,
        role: Optional[str] = None,
        severity: Optional[str] = None,
        limit: int = 100
    ) -> List[Dict[str, Any]]:
        """Retrieves and filters audit logs for administrator oversight."""
        filtered = self.logs
        if action:
            filtered = [l for l in filtered if l["action"].lower() == action.lower()]
        if role:
            filtered = [l for l in filtered if l["role"].lower() == role.lower()]
        if severity:
            filtered = [l for l in filtered if l["severity"].lower() == severity.lower()]
        return filtered[:limit]

# Singleton audit logger instance
audit_logger = AuditLogger()
