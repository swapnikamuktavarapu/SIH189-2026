from typing import List, Dict, Any, Optional
from pydantic import BaseModel, Field

# --- Graph Models with Evidence vs AI Lead Classification ---

class EntityNode(BaseModel):
    id: str
    label: str
    type: str  # Person, Vehicle, BankAccount, Location, Organization
    properties: Dict[str, Any] = Field(default_factory=dict)
    degree: float = 0.0
    betweenness: float = 0.0
    pagerank: float = 0.0
    community: int = 0
    anomaly_score: float = 0.0
    risk_score: float = 0.0
    is_bridge: bool = False
    is_anomaly: bool = False
    classification: str = "RECORDED FACT"  # RECORDED FACT, VERIFIED POLICE RECORD, AI-GENERATED LEAD, UNVERIFIED PUBLIC REPORT

class GraphEdge(BaseModel):
    id: str
    source: str
    target: str
    label: str  # CALLS, TRANSFERRED_MONEY, OWNS_VEHICLE, ASSOCIATED_WITH, SIGHTED_AT, etc.
    weight: float = 1.0
    properties: Dict[str, Any] = Field(default_factory=dict)
    is_anomalous: bool = False
    classification: str = "RECORDED FACT"  # RECORDED FACT, VERIFIED POLICE RECORD, AI-GENERATED LEAD

class GraphPayload(BaseModel):
    case_id: str
    case_title: str
    nodes: List[EntityNode]
    edges: List[GraphEdge]
    node_count: int
    edge_count: int
    bridge_count: int
    anomaly_count: int
    communities_count: int

# --- Case and Intake Models ---

class CaseSummary(BaseModel):
    case_id: str
    title: str
    crime_category: str
    status: str
    lead_suspect_id: Optional[str] = None
    lead_suspect_name: Optional[str] = None
    incident_date: str
    location: str
    total_entities: int
    risk_level: str  # CRITICAL, HIGH, ELEVATED, MODERATE
    priority_risk_score: float
    assigned_investigator: Optional[str] = "DSP Vikramaditya Deshmukh"
    assigned_constable: Optional[str] = "Head Constable Ramesh Goud"
    golden_hour_active: bool = False

class FIRIntakeRequest(BaseModel):
    case_id: str
    incident_date: str
    crime_category: str
    location: str
    suspect_name: str
    alias: Optional[str] = None
    phone: Optional[str] = None
    national_id: Optional[str] = None
    vehicle_plate: Optional[str] = None
    bank_account: Optional[str] = None
    notes: Optional[str] = None
    # Rich Telangana Police FIR fields (all optional with default None for full backward compatibility)
    police_station: Optional[str] = None
    ps_code: Optional[str] = None
    district: Optional[str] = None
    state: Optional[str] = "Telangana"
    gd_entry_no: Optional[str] = None
    fir_no: Optional[str] = None
    complainant_name: Optional[str] = None
    complainant_phone: Optional[str] = None
    complainant_address: Optional[str] = None
    complainant_email: Optional[str] = None
    complainant_relation: Optional[str] = None
    incident_time: Optional[str] = None
    location_type: Optional[str] = None
    crime_subcategory: Optional[str] = None
    applicable_sections: Optional[str] = None
    timeline_events: Optional[List[Dict[str, Any]]] = None
    suspects_list: Optional[List[Dict[str, Any]]] = None
    witnesses_list: Optional[List[Dict[str, Any]]] = None
    property_items: Optional[List[Dict[str, Any]]] = None
    evidence_items: Optional[List[Dict[str, Any]]] = None
    action_taken: Optional[Dict[str, Any]] = None

class EvidenceInjectionRequest(BaseModel):
    case_id: str
    source_id: str
    source_label: Optional[str] = None
    source_type: Optional[str] = "Person"
    target_id: str
    target_label: Optional[str] = None
    target_type: Optional[str] = "Person"
    relationship_type: str  # CALLS, TRANSFERRED_MONEY, OWNS_VEHICLE, ASSOCIATED_WITH, SIGHTED_AT
    amount: Optional[float] = None
    duration_sec: Optional[int] = None
    timestamp: Optional[str] = None
    notes: Optional[str] = None
    created_by: Optional[str] = "Officer Injected"
    classification: Optional[str] = "VERIFIED POLICE RECORD"

class BatchIngestResult(BaseModel):
    filename: str
    table_type: str
    total_rows: int
    normalized_rows: int
    duplicates_discarded: int
    entities_merged: int
    resolution_confidence: float
    status: str
    messages: List[str]

# --- Dossier & XAI Models ---

class XAIInsight(BaseModel):
    id: str
    category: str
    severity: str  # CRITICAL, HIGH, WARNING, INFO
    title: str
    description: str
    involved_entities: List[str]
    confidence_score: float
    classification: str = "AI-GENERATED LEAD"

class SuspectDossierItem(BaseModel):
    person_id: str
    name: str
    alias: Optional[str] = None
    role_in_syndicate: str
    composite_risk_score: float
    degree_centrality: float
    betweenness_centrality: float
    anomaly_score: float
    prior_cases_count: int
    is_bridge: bool
    phone: Optional[str] = None
    primary_vehicle: Optional[str] = None
    linked_accounts: List[str] = Field(default_factory=list)
    classification: str = "RECORDED FACT"

class DossierReportResponse(BaseModel):
    case_id: str
    case_title: str
    crime_category: str
    incident_date: str
    location: str
    composite_risk_score: float
    risk_level: str
    score_breakdown: Dict[str, float]
    primary_suspects: List[SuspectDossierItem]
    detected_cells: List[Dict[str, Any]]
    xai_insights: List[XAIInsight]
    financial_trail: List[Dict[str, Any]]
    movement_timeline: List[Dict[str, Any]]
    evidence_items: List[Dict[str, Any]] = Field(default_factory=list)
    disclaimer: str = "CONFIDENTIAL AI INVESTIGATIVE LEAD - REQUIRES INDEPENDENT POLICE VERIFICATION"

# --- Authentication & User Management Models ---

class UserLoginRequest(BaseModel):
    username: str
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_id: str
    username: str
    role: str
    full_name: str
    badge_number: Optional[str] = None
    department: Optional[str] = None

class UserResponse(BaseModel):
    user_id: str
    username: str
    full_name: str
    email: str
    badge_number: Optional[str] = None
    role: str
    department: Optional[str] = None
    is_active: bool
    created_at: str
    last_login: Optional[str] = None

class UserCreateRequest(BaseModel):
    username: str
    password: str
    full_name: str
    email: str
    badge_number: Optional[str] = None
    role: str  # admin, investigator, constable
    department: Optional[str] = None

class UserUpdateRequest(BaseModel):
    full_name: Optional[str] = None
    role: Optional[str] = None
    is_active: Optional[bool] = None
    password: Optional[str] = None
    department: Optional[str] = None

# --- Admin & Audit Models ---

class AuditLogEntry(BaseModel):
    log_id: str
    timestamp: str
    actor_id: str
    actor_name: str
    role: str
    action: str
    resource_type: str
    resource_id: str
    severity: str
    details: str
    ip_address: str

class SystemOverview(BaseModel):
    total_users: int
    active_users: int
    investigators: int
    constables: int
    admins: int
    active_investigations: int
    pending_public_reports: int
    nodes_loaded: int
    edges_loaded: int
    system_status: str

# --- Public Crime Reporting & OTP Models ---

class OTPRequest(BaseModel):
    phone: str

class OTPVerifyRequest(BaseModel):
    phone: str
    otp: str

class PublicReportSubmitRequest(BaseModel):
    reporter_name: str
    contact_number: str
    email: Optional[str] = None
    crime_category: str
    incident_datetime: str
    location: str
    description: str
    suspect_information: Optional[str] = None
    vehicle_information: Optional[str] = None
    evidence_metadata: Optional[str] = None

class PublicReportRecord(BaseModel):
    report_id: str
    submitted_at: str
    reporter_name: str
    contact_number: str
    email: Optional[str] = None
    crime_category: str
    incident_datetime: str
    location: str
    description: str
    suspect_information: Optional[str] = None
    vehicle_information: Optional[str] = None
    evidence_metadata: Optional[str] = None
    contact_verified: bool
    validation_status: str
    verification_status: str
    assigned_officer: Optional[str] = None
    priority: str
    priority_reasons: List[str] = Field(default_factory=list)
    created_case_id: Optional[str] = None
    rejection_reason: Optional[str] = None
    reviewed_at: Optional[str] = None

class PublicReportStatusResponse(BaseModel):
    report_id: str
    submitted_at: str
    crime_category: str
    verification_status: str
    contact_verified: bool
    message: str

class PublicReportActionRequest(BaseModel):
    action: str  # VERIFY, REQUEST_INFO, REJECT, CONVERT_TO_FIR
    reason: Optional[str] = None

# --- Investigation Timeline & Golden-Hour Models ---

class TimelineEvent(BaseModel):
    timestamp: str
    category: str
    entity: str
    event: str
    location: Optional[str] = None
    classification: str
    source_dataset: str
    is_anomalous: bool = False

class GoldenHourAssessment(BaseModel):
    case_id: str
    urgency_level: str  # CRITICAL, HIGH, MEDIUM, LOW
    elapsed_hours: float
    is_golden_hour_active: bool
    reasons: List[str]
    recommended_actions: List[str]

class InvestigationNote(BaseModel):
    note_id: str
    case_id: str
    author_id: str
    author_name: str
    timestamp: str
    note_text: str
    classification: str = "CONFIDENTIAL OFFICER NOTE"

# --- Claude AI Assistant Models ---

class AIAssistantQueryRequest(BaseModel):
    query: str
    case_id: str

class AIAssistantResponse(BaseModel):
    summary: str
    recorded_facts: List[str]
    connections: List[str]
    ai_leads: List[str]
    recommended_actions: List[str]
    data_sources: List[str]
    confidence: str
    disclaimer: str = "AI-generated investigative leads require independent police verification."
