import React, { useState, useEffect, useCallback } from 'react';
import { 
  FileText, 
  UploadCloud, 
  CheckCircle2, 
  AlertTriangle, 
  UserPlus, 
  CreditCard, 
  Car, 
  Phone, 
  MapPin, 
  Calendar,
  Layers,
  ArrowRight,
  Sparkles,
  Database,
  ShieldAlert,
  Search,
  Filter,
  Clock,
  ShieldCheck,
  HelpCircle,
  X,
  RefreshCw,
  Eye,
  Edit3,
  Printer,
  Plus,
  Trash2,
  Shield,
  QrCode,
  FileCheck,
  Send,
  User,
  AlertCircle
} from 'lucide-react';

const CRIME_CATEGORIES = [
  "Hawala & Cyber-Financial Fraud",
  "Organized Extortion & Protection Racket",
  "Inter-State Luxury Vehicle Theft",
  "Cross-Border Smuggling & Contraband",
  "Illicit Arms & Ammunition Nexus",
  "Darknet Narcotics Distribution",
  "Special Syndicate Investigation"
];

const SUPPORTED_TABLES = [
  { id: "people", label: "people.csv (Persons & Aliases)" },
  { id: "organizations", label: "organizations.csv (Front Companies)" },
  { id: "addresses", label: "addresses.csv (Geo Coordinates)" },
  { id: "criminal_records", label: "criminal_records.csv (Prior History)" },
  { id: "fir_crime_reports", label: "fir_crime_reports.csv (Police FIRs)" },
  { id: "cctv_anpr_information", label: "cctv_anpr_information.csv (ANPR Sightings)" },
  { id: "previous_cases", label: "previous_cases.csv (Case History)" },
  { id: "court_records", label: "court_records.csv (Judicial Outcomes)" },
  { id: "phone_call_metadata", label: "phone_call_metadata.csv (CDR & Tower)" },
  { id: "email_communication_metadata", label: "email_communication_metadata.csv (Email/Chats)" },
  { id: "social_media_relationships", label: "social_media_relationships.csv (Social Links)" },
  { id: "bank_transactions", label: "bank_transactions.csv (Financial Logs)" },
  { id: "vehicle_registrations", label: "vehicle_registrations.csv (Vahan Registry)" }
];

export default function ConstableIntake({ onFIRAdded, onDatasetIngested, token }) {
  const [activeTab, setActiveTab] = useState('manual'); // 'manual' | 'bulk' | 'verification'
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const getDemoFirTemplate = () => ({
    police_station: "Cyberabad Central Police Station",
    ps_code: "PS-CYB-04",
    district: "Cyberabad Police Commissionerate",
    state: "Telangana",
    gd_entry_no: `GD/2026/${Math.floor(1000 + Math.random() * 9000)}`,
    fir_no: `FIR/2026/${Math.floor(100 + Math.random() * 900)}`,
    case_id: `FIR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
    registration_datetime: new Date().toISOString().slice(0, 16),
    complainant_name: "Rahul Verma",
    complainant_age: "34",
    complainant_gender: "Male",
    complainant_father_husband: "Late Ramesh Verma",
    complainant_phone: "+91 98490 22341",
    complainant_email: "r.verma@example.com",
    complainant_address: "Plot 42, Jubilee Hills Road No. 10, Hyderabad, Telangana",
    complainant_relation: "Victim / Aggrieved Party",
    complainant_language: "Telugu & English",
    incident_date: new Date().toISOString().slice(0, 10),
    incident_time: "22:30",
    place_of_occurrence: "Opp. Cyber Gateway, Hitec City Main Road, Hyderabad",
    location_type: "Commercial IT & Financial Corridor",
    crime_category: CRIME_CATEGORIES[0],
    crime_subcategory: "Hawala Fund Divergence & Armed Extortion",
    applicable_sections: "BNS 316(2) [Cheating], BNS 303 [Theft], IT Act Sec 66D, PMLA Sec 3/4",
    incident_description: "Complainant was intercepted while returning from office by two unknown individuals who brandished concealed firearms, demanded delivery of corporate financial ledgers, and coerced encrypted electronic transfers.",
    timeline_events: [
      { time: "22:15", description: "Victim exited corporate office building and started walking toward the parking corridor." },
      { time: "22:25", description: "Black luxury SUV blocked the victim's vehicle; two masked individuals emerged brandishing concealed weapons." },
      { time: "22:28", description: "Suspects demanded delivery of financial ledger and extorted encrypted Hawala transfer credentials." },
      { time: "22:32", description: "Suspects seized mobile phone, ledger flash drive, and fled at high speed toward Gachibowli Outer Ring Road toll junction." }
    ],
    suspects: [
      {
        name: "Vikram Malhotra",
        alias: "Bhaiya / Don",
        age: "42",
        approx_age: "40-45",
        gender: "Male",
        physical_description: "5'10\", athletic build, deep scar across right jawline",
        language: "Hindi / Dakhni Urdu",
        clothing: "Dark bomber jacket, navy jeans, black cap",
        phone: "+91 98201 44810",
        national_id: "4592-8819-2041",
        role: "Key Coordinator / Hawala Syndicate Boss",
        vehicle_plate: "TS09-EA-4412",
        bank_account: "HDFC-9918234120"
      }
    ],
    victim_name: "Rahul Verma",
    victim_contact: "+91 98490 22341",
    injury_report: "Minor Bruising / Physical Intimidation",
    threats_made: "Firearms displayed with verbal death threats against family if police notified",
    stolen_phone: "Apple iPhone 15 Pro Max (IMEI: 356891102938491)",
    property_loss_summary: "Corporate financial ledger, mobile phone, ₹1,50,000 cash, Hawala ledger notes",
    property_items: [
      { item_name: "Apple iPhone 15 Pro Max", estimated_loss: "145000", serial_no: "IMEI: 356891102938491", status: "Stolen" },
      { item_name: "Cash Currency (₹500 notes)", estimated_loss: "150000", serial_no: "Bundle Ref: B-8819", status: "Stolen" },
      { item_name: "Encrypted Flash Drive (Ledger)", estimated_loss: "25000", serial_no: "SanDisk 128GB #SD-091", status: "Stolen" }
    ],
    witnesses: [
      {
        name: "Satish Reddy",
        contact: "+91 98480 11928",
        address: "Security Desk, Cyber Gateway Gate 2, Hyderabad",
        statement: "Saw black SUV TS09-EA-4412 waiting with hazard lights on; witnessed two males intercepting victim and fleeing at high speed."
      }
    ],
    vehicle_type: "Luxury SUV",
    vehicle_colour: "Metallic Black",
    vehicle_plate: "TS09-EA-4412",
    vehicle_make_model: "Toyota Fortuner (2023 Facelift)",
    vehicle_identifiers: "Dark tinted rear windows, dent on rear left bumper, amber siren grill",
    vehicle_owner: "Registered under front entity: Om Logistics Ltd",
    evidence_items: [
      {
        type: "CCTV Footage",
        description: "ANPR Camera #04 high-resolution capture of vehicle fleeing toward Gachibowli ORR junction at 22:34 hrs",
        reference_id: "EVD-2026-0891-CCTV",
        source: "Cyberabad Traffic Command Center ANPR Feed",
        datetime: "2026-09-08 22:34",
        status: "Seized & Preserved",
        classification: "RECORDED FACT"
      },
      {
        type: "Call Detail Records",
        description: "Burner SIM +91 98201 44810 pinged Begumpet tower 12 minutes prior to intercept",
        reference_id: "EVD-2026-0891-CDR",
        source: "Airtel / Telecom Service Provider Tower Log",
        datetime: "2026-09-08 22:18",
        status: "Analyzed by Cyber Cell",
        classification: "VERIFIED POLICE RECORD"
      },
      {
        type: "Bank Transaction",
        description: "Isolation Forest flagged sudden ₹25,00,000 nocturnal transfer out of linked mule account HDFC-9918234120",
        reference_id: "EVD-2026-0891-TXN",
        source: "FIU-IND Suspicious Transaction Report",
        datetime: "2026-09-08 01:00",
        status: "Freeze Request Forwarded",
        classification: "AI-GENERATED LEAD"
      }
    ],
    registered_by: "Head Constable Ramesh Goud",
    investigating_officer: "DSP Vikramaditya Deshmukh",
    io_rank_station: "Deputy Superintendent of Police, Special Cyber & Organized Crime Unit",
    dispatch_datetime: new Date().toISOString().slice(0, 16),
    case_status: "Under Active Investigation - Immediate Field Teams Dispatched",
    initial_action_taken: "Alert transmitted to all ORR toll plazas; CCTV footage impounded; Cyber cell issued urgent mule bank account freeze requisition.",
    officer_remarks: "High-priority syndicate incident matching modus operandi of Operation Midnight Gold. Immediate golden-hour protocol initiated.",
    additional_info: "Complainant states that suspect referred to an individual named 'Tiger' on speakerphone during the extortion. Possible inter-state syndicate linkage with vehicle theft ring.",
    declaration_confirmed: true,
    declaration_date: new Date().toISOString().slice(0, 10),
    sho_name: "Inspector K. Rajender Reddy",
    sho_badge: "SHO-CYB-0089"
  });

  const getBlankFirTemplate = () => ({
    police_station: "",
    ps_code: "",
    district: "",
    state: "Telangana",
    gd_entry_no: `GD/${new Date().getFullYear()}/${Math.floor(1000 + Math.random() * 9000)}`,
    fir_no: `FIR/${new Date().getFullYear()}/${Math.floor(100 + Math.random() * 900)}`,
    case_id: `CASE-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
    registration_datetime: new Date().toISOString().slice(0, 16),
    complainant_name: "",
    complainant_age: "",
    complainant_gender: "Male",
    complainant_father_husband: "",
    complainant_phone: "",
    complainant_email: "",
    complainant_address: "",
    complainant_relation: "Victim / Aggrieved Party",
    complainant_language: "",
    incident_date: new Date().toISOString().slice(0, 10),
    incident_time: "12:00",
    place_of_occurrence: "",
    location_type: "",
    crime_category: CRIME_CATEGORIES[0],
    crime_subcategory: "",
    applicable_sections: "",
    incident_description: "",
    timeline_events: [
      { time: "12:00", description: "" }
    ],
    suspects: [
      {
        name: "",
        alias: "",
        age: "",
        approx_age: "",
        gender: "Male",
        physical_description: "",
        language: "",
        clothing: "",
        phone: "",
        national_id: "",
        role: "Primary Suspect",
        vehicle_plate: "",
        bank_account: ""
      }
    ],
    victim_name: "",
    victim_contact: "",
    injury_report: "",
    threats_made: "",
    stolen_phone: "",
    property_loss_summary: "",
    property_items: [
      { item_name: "", estimated_loss: "", serial_no: "", status: "Stolen" }
    ],
    witnesses: [
      { name: "", contact: "", address: "", statement: "" }
    ],
    vehicle_type: "",
    vehicle_colour: "",
    vehicle_plate: "",
    vehicle_make_model: "",
    vehicle_identifiers: "",
    vehicle_owner: "",
    evidence_items: [
      {
        type: "Physical Evidence",
        description: "",
        reference_id: `EVD-${Math.floor(1000 + Math.random() * 9000)}`,
        source: "",
        datetime: new Date().toISOString().slice(0, 16),
        status: "Seized",
        classification: "RECORDED FACT"
      }
    ],
    registered_by: "",
    investigating_officer: "",
    io_rank_station: "",
    dispatch_datetime: new Date().toISOString().slice(0, 16),
    case_status: "Under Active Investigation",
    initial_action_taken: "",
    officer_remarks: "",
    additional_info: "",
    declaration_confirmed: true,
    declaration_date: new Date().toISOString().slice(0, 10),
    sho_name: "",
    sho_badge: ""
  });

  // =========================================================
  // TELANGANA STATE POLICE DIGITAL FIR DOCUMENT STATE (1-12)
  // =========================================================
  const [firDoc, setFirDoc] = useState(getDemoFirTemplate());

  const [formSubmitting, setFormSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [validationErrors, setValidationErrors] = useState([]);

  // Bulk Ingest State
  const [selectedTable, setSelectedTable] = useState(SUPPORTED_TABLES[0].id);
  const [uploadFile, setUploadFile] = useState(null);
  const [ingesting, setIngesting] = useState(false);
  const [ingestLogs, setIngestLogs] = useState([]);

  // Verification Queue State
  const [reports, setReports] = useState([]);
  const [reportsLoading, setReportsLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [reportSearchQuery, setReportSearchQuery] = useState('');
  const [actionLoadingId, setActionLoadingId] = useState(null);
  const [rejectModalReport, setRejectModalReport] = useState(null);
  const [rejectReason, setRejectReason] = useState('');
  const [actionSuccessMsg, setActionSuccessMsg] = useState(null);

  // Fetch Quarantined Reports
  const fetchReports = useCallback(async () => {
    setReportsLoading(true);
    try {
      const headers = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const res = await fetch('/api/constable/reports', { headers });
      if (res.ok) {
        const data = await res.json();
        setReports(data);
      }
    } catch (err) {
      console.error("Failed to load quarantined public reports:", err);
    } finally {
      setReportsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (activeTab === 'verification') {
      fetchReports();
    }
  }, [activeTab, fetchReports]);

  // =========================================================
  // DYNAMIC ARRAY MANIPULATION HANDLERS
  // =========================================================

  // Section 4: Timeline Events
  const addTimelineEvent = () => {
    setFirDoc(prev => ({
      ...prev,
      timeline_events: [
        ...prev.timeline_events,
        { time: new Date().toTimeString().slice(0, 5), description: "" }
      ]
    }));
  };

  const updateTimelineEvent = (index, field, value) => {
    setFirDoc(prev => {
      const updated = [...prev.timeline_events];
      updated[index][field] = value;
      return { ...prev, timeline_events: updated };
    });
  };

  const removeTimelineEvent = (index) => {
    setFirDoc(prev => ({
      ...prev,
      timeline_events: prev.timeline_events.filter((_, i) => i !== index)
    }));
  };

  // Section 5: Suspects
  const addSuspect = () => {
    setFirDoc(prev => ({
      ...prev,
      suspects: [
        ...prev.suspects,
        {
          name: "",
          alias: "",
          age: "",
          approx_age: "",
          gender: "Male",
          physical_description: "",
          language: "",
          clothing: "",
          phone: "",
          national_id: "",
          role: "Syndicate Associate / Operative",
          vehicle_plate: "",
          bank_account: ""
        }
      ]
    }));
  };

  const updateSuspect = (index, field, value) => {
    setFirDoc(prev => {
      const updated = [...prev.suspects];
      updated[index][field] = value;
      return { ...prev, suspects: updated };
    });
  };

  const removeSuspect = (index) => {
    if (firDoc.suspects.length <= 1) return;
    setFirDoc(prev => ({
      ...prev,
      suspects: prev.suspects.filter((_, i) => i !== index)
    }));
  };

  // Section 6: Property Items
  const addPropertyItem = () => {
    setFirDoc(prev => ({
      ...prev,
      property_items: [
        ...prev.property_items,
        { item_name: "", estimated_loss: "", serial_no: "", status: "Stolen" }
      ]
    }));
  };

  const updatePropertyItem = (index, field, value) => {
    setFirDoc(prev => {
      const updated = [...prev.property_items];
      updated[index][field] = value;
      return { ...prev, property_items: updated };
    });
  };

  const removePropertyItem = (index) => {
    setFirDoc(prev => ({
      ...prev,
      property_items: prev.property_items.filter((_, i) => i !== index)
    }));
  };

  // Section 7: Witnesses
  const addWitness = () => {
    setFirDoc(prev => ({
      ...prev,
      witnesses: [
        ...prev.witnesses,
        { name: "", contact: "", address: "", statement: "" }
      ]
    }));
  };

  const updateWitness = (index, field, value) => {
    setFirDoc(prev => {
      const updated = [...prev.witnesses];
      updated[index][field] = value;
      return { ...prev, witnesses: updated };
    });
  };

  const removeWitness = (index) => {
    setFirDoc(prev => ({
      ...prev,
      witnesses: prev.witnesses.filter((_, i) => i !== index)
    }));
  };

  // Section 9: Evidence Items
  const addEvidenceItem = () => {
    setFirDoc(prev => ({
      ...prev,
      evidence_items: [
        ...prev.evidence_items,
        {
          type: "Physical Evidence",
          description: "",
          reference_id: `EVD-${Math.floor(1000 + Math.random() * 9000)}`,
          source: "",
          datetime: new Date().toISOString().slice(0, 16),
          status: "Seized",
          classification: "RECORDED FACT"
        }
      ]
    }));
  };

  const updateEvidenceItem = (index, field, value) => {
    setFirDoc(prev => {
      const updated = [...prev.evidence_items];
      updated[index][field] = value;
      return { ...prev, evidence_items: updated };
    });
  };

  const removeEvidenceItem = (index) => {
    setFirDoc(prev => ({
      ...prev,
      evidence_items: prev.evidence_items.filter((_, i) => i !== index)
    }));
  };

  // =========================================================
  // FORM VALIDATION & SUBMISSION
  // =========================================================
  const validateForm = () => {
    const errors = [];
    if (!firDoc.crime_category?.trim()) errors.push("Crime Category is required.");
    if (!firDoc.incident_date?.trim()) errors.push("Date of Incident is required.");
    if (!firDoc.place_of_occurrence?.trim()) errors.push("Place of Occurrence is required.");
    if (!firDoc.complainant_name?.trim()) errors.push("Complainant / Informant Name is required.");
    if (!firDoc.incident_description?.trim()) errors.push("Brief Description of Incident is required.");
    if (!firDoc.suspects[0]?.name?.trim()) errors.push("At least one Suspect Name (Primary Subject) is required.");
    return errors;
  };

  const handleManualSubmit = async (e) => {
    if (e) e.preventDefault();

    const errors = validateForm();
    if (errors.length > 0) {
      setValidationErrors(errors);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setValidationErrors([]);
    setFormSubmitting(true);
    setSubmissionResult(null);

    try {
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const primarySuspect = firDoc.suspects[0] || {};

      // Consolidate rich structured notes
      const structuredNotes = `[CCTNS FIR INTAKE: ${firDoc.fir_no}]
Complainant: ${firDoc.complainant_name} (${firDoc.complainant_phone})
Incident: ${firDoc.incident_description}
Location: ${firDoc.place_of_occurrence} (${firDoc.location_type})
Applicable Sections: ${firDoc.applicable_sections}
Initial Action Taken: ${firDoc.initial_action_taken}
Officer Remarks: ${firDoc.officer_remarks}`;

      const payload = {
        case_id: firDoc.case_id,
        incident_date: `${firDoc.incident_date} ${firDoc.incident_time || '00:00'}:00`,
        crime_category: firDoc.crime_category,
        location: firDoc.place_of_occurrence,
        suspect_name: primarySuspect.name,
        alias: primarySuspect.alias,
        phone: primarySuspect.phone,
        national_id: primarySuspect.national_id,
        vehicle_plate: firDoc.vehicle_plate || primarySuspect.vehicle_plate,
        bank_account: primarySuspect.bank_account,
        notes: structuredNotes,
        police_station: firDoc.police_station,
        ps_code: firDoc.ps_code,
        district: firDoc.district,
        state: firDoc.state,
        gd_entry_no: firDoc.gd_entry_no,
        fir_no: firDoc.fir_no,
        complainant_name: firDoc.complainant_name,
        complainant_phone: firDoc.complainant_phone,
        complainant_address: firDoc.complainant_address,
        complainant_email: firDoc.complainant_email,
        complainant_relation: firDoc.complainant_relation,
        incident_time: firDoc.incident_time,
        location_type: firDoc.location_type,
        crime_subcategory: firDoc.crime_subcategory,
        applicable_sections: firDoc.applicable_sections,
        timeline_events: firDoc.timeline_events,
        suspects_list: firDoc.suspects,
        witnesses_list: firDoc.witnesses,
        property_items: firDoc.property_items,
        evidence_items: firDoc.evidence_items,
        action_taken: {
          registered_by: firDoc.registered_by,
          investigating_officer: firDoc.investigating_officer,
          dispatch_datetime: firDoc.dispatch_datetime,
          case_status: firDoc.case_status,
          initial_action: firDoc.initial_action_taken
        }
      };

      const res = await fetch('/api/intake/fir', {
        method: 'POST',
        headers,
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || "Server error recording FIR.");
      }

      const data = await res.json();
      setSubmissionResult(data);
      if (onFIRAdded) onFIRAdded(data);

      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error("Failed to submit digital FIR:", err);
      alert(err.message || "Error submitting FIR to backend server.");
    } finally {
      setFormSubmitting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Bulk Upload Handler
  const handleBulkUpload = async (e) => {
    e.preventDefault();
    if (!uploadFile) {
      alert("Please choose or drag a CSV file first.");
      return;
    }

    setIngesting(true);
    const body = new FormData();
    body.append('file', uploadFile);
    body.append('table_type', selectedTable);

    try {
      const headers = {};
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const res = await fetch('/api/intake/csv', {
        method: 'POST',
        headers,
        body
      });
      const data = await res.json();
      setIngestLogs(prev => [data, ...prev]);
      if (onDatasetIngested) onDatasetIngested(data);
      setUploadFile(null);
    } catch (err) {
      console.error("Bulk CSV ingest error:", err);
      alert("Error ingesting CSV file.");
    } finally {
      setIngesting(false);
    }
  };

  // Constable Verification Action Handler
  const handleReportAction = async (reportId, action, reason = null) => {
    setActionLoadingId(reportId);
    setActionSuccessMsg(null);

    try {
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const res = await fetch(`/api/constable/reports/${reportId}/action`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ action, reason })
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || "Failed to execute report action.");
      }

      const result = await res.json();
      setActionSuccessMsg(result.message);

      if (action === 'CONVERT_TO_FIR' && result.case_id) {
        if (onFIRAdded) {
          onFIRAdded({ case_id: result.case_id, message: result.message });
        }
      }

      await fetchReports();
      setRejectModalReport(null);
      setRejectReason('');
    } catch (err) {
      alert(`Action error: ${err.message}`);
    } finally {
      setActionLoadingId(null);
    }
  };

  const filteredReports = reports.filter((r) => {
    if (statusFilter !== 'ALL' && r.verification_status !== statusFilter) return false;
    if (reportSearchQuery) {
      const q = reportSearchQuery.toLowerCase();
      const matchId = r.report_id?.toLowerCase().includes(q);
      const matchCat = r.crime_category?.toLowerCase().includes(q);
      const matchName = r.reporter_name?.toLowerCase().includes(q);
      const matchLoc = r.location?.toLowerCase().includes(q);
      const matchDesc = r.description?.toLowerCase().includes(q);
      if (!matchId && !matchCat && !matchName && !matchLoc && !matchDesc) return false;
    }
    return true;
  });

  const pendingCount = reports.filter(r => r.verification_status === 'SUBMITTED' || r.verification_status === 'UNDER_REVIEW').length;

  return (
    <div className="h-full flex flex-col bg-slate-950 p-3 sm:p-6 overflow-y-auto font-sans print:p-0 print:bg-white">
      {/* Top Banner & Tab Controls (Hidden during print) */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800 print:hidden">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/30">
              CONSTABLE STATION // DIGITAL INTAKE DESK
            </span>
            <span className="text-xs text-slate-500 font-mono">CCTNS-TELANGANA-SECURE</span>
          </div>
          <h1 className="text-xl font-extrabold text-slate-100 mt-1">
            Official Crime Entry, Batch Ingestion & Citizen Verification
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Log official Telangana State Police FIRs, ingest 13 relational datasets, or review quarantined citizen reports.
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-xl shadow-inner flex-wrap gap-1">
          <button
            onClick={() => {
              setActiveTab('manual');
              setFirDoc(getDemoFirTemplate());
              setSubmissionResult(null);
            }}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'manual' && firDoc.complainant_name === 'Rahul Verma'
                ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="h-4 w-4" />
            <span>Digital FIR Entry (Sections 1-12)</span>
          </button>
          <button
            onClick={() => {
              setActiveTab('manual');
              setFirDoc(getBlankFirTemplate());
              setSubmissionResult(null);
            }}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'manual' && firDoc.complainant_name !== 'Rahul Verma'
                ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Edit3 className="h-4 w-4" />
            <span>Manual FIR Entry</span>
          </button>
          <button
            onClick={() => setActiveTab('bulk')}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'bulk'
                ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <UploadCloud className="h-4 w-4" />
            <span>Bulk CSV (13 Tables)</span>
          </button>
          <button
            onClick={() => setActiveTab('verification')}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'verification'
                ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-lg shadow-amber-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldAlert className="h-4 w-4" />
            <span>Public Reports Queue</span>
            {pendingCount > 0 && (
              <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-rose-500 text-white font-mono font-bold">
                {pendingCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Main Workspace Body */}
      <div className="mt-4 flex-1">
        {/* ========================================================= */}
        {/* TAB 1: TELANGANA STATE POLICE DIGITAL FIR DOCUMENT (1-12) */}
        {/* ========================================================= */}
        {activeTab === 'manual' && (
          <div className="space-y-4">
            {/* Control Bar (Preview, Print, Submit) */}
            <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3 bg-slate-900 border border-slate-800 p-3 rounded-xl shadow-lg print:hidden">
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => setIsPreviewMode(false)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 ${
                    !isPreviewMode 
                      ? 'bg-sky-600 text-white shadow' 
                      : 'bg-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  <span>Editable Form</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsPreviewMode(true)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1.5 ${
                    isPreviewMode 
                      ? 'bg-amber-600 text-white shadow' 
                      : 'bg-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Official Document Preview</span>
                </button>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition flex items-center space-x-1.5"
                  title="Print Official Police Document"
                >
                  <Printer className="h-3.5 w-3.5 text-sky-400" />
                  <span>Print FIR (PDF)</span>
                </button>

                <button
                  type="button"
                  onClick={handleManualSubmit}
                  disabled={formSubmitting}
                  className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white text-xs font-bold font-mono shadow-md shadow-emerald-600/30 transition flex items-center space-x-1.5 disabled:opacity-50"
                >
                  {formSubmitting ? (
                    <>
                      <div className="h-3.5 w-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Recording FIR & Updating Graph...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Record FIR & Update Live Network</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Validation Errors Notice */}
            {validationErrors.length > 0 && (
              <div className="max-w-5xl mx-auto bg-rose-950/40 border border-rose-500/50 rounded-xl p-3 text-xs text-rose-300 space-y-1 print:hidden">
                <div className="font-bold flex items-center space-x-1.5">
                  <AlertTriangle className="h-4 w-4 text-rose-400" />
                  <span>Incomplete Form Submission — Please fill mandatory fields:</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 pl-6">
                  {validationErrors.map((err, i) => (
                    <div key={i}>• {err}</div>
                  ))}
                </div>
              </div>
            )}

            {/* Success Banner */}
            {submissionResult && (
              <div className="max-w-5xl mx-auto bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-4 flex items-start space-x-3 text-emerald-300 print:hidden">
                <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm text-emerald-200">
                      FIR Recorded & Integrated Into Graph Engine
                    </h4>
                    <span className="text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-500/40">
                      {submissionResult.resolution_badge || "Lead Validated"}
                    </span>
                  </div>
                  <p className="text-xs text-emerald-400/90 mt-1">
                    {submissionResult.message} Official Case ID: <strong className="font-mono">{submissionResult.case_id}</strong>. Lead Suspect: <strong className="font-mono">{submissionResult.lead_suspect_id}</strong>. Live network graph recalculated.
                  </p>
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* THE OFFICIAL TELANGANA STATE POLICE FIR DOCUMENT CONTAINER */}
            {/* ========================================================= */}
            <div className="max-w-5xl mx-auto bg-white text-slate-900 border border-slate-300 shadow-2xl rounded-sm p-4 sm:p-8 font-sans print:p-0 print:border-0 print:shadow-none print:max-w-full">
              
              {/* DOCUMENT OFFICIAL HEADER */}
              <div className="border-b-2 border-slate-800 pb-4 mb-4">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  {/* Police Star & Emblem Representation */}
                  <div className="flex items-center space-x-3">
                    <div className="h-16 w-16 rounded-full border-2 border-[#0f2d59] p-1 flex items-center justify-center bg-[#0f2d59]/5 shrink-0">
                      <div className="h-13 w-13 rounded-full border border-[#0f2d59] flex flex-col items-center justify-center text-center p-0.5">
                        <Shield className="h-7 w-7 text-[#0f2d59]" />
                        <span className="text-[6px] font-bold uppercase tracking-tighter text-[#0f2d59] leading-none">POLICE</span>
                      </div>
                    </div>
                    <div>
                      <h2 className="text-sm sm:text-base font-extrabold uppercase tracking-wide text-slate-900 font-serif">
                        Government of Telangana
                      </h2>
                      <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#0f2d59]">
                        Telangana State Police
                      </h3>
                      <p className="text-[10px] text-slate-600 font-mono">
                        Integrated Crime and Criminal Tracking Network and Systems (CCTNS)
                      </p>
                    </div>
                  </div>

                  {/* Title Box & Act Ref */}
                  <div className="text-center sm:text-right">
                    <div className="inline-block border-2 border-[#0f2d59] px-4 py-1.5 bg-[#0f2d59]/5 rounded-sm">
                      <h1 className="text-sm sm:text-base font-black uppercase tracking-wider text-[#0f2d59]">
                        FIRST INFORMATION REPORT (FIR)
                      </h1>
                      <p className="text-[9px] text-slate-600 font-bold">
                        (Under Section 154 Cr.P.C. / BNSS 2023)
                      </p>
                    </div>
                  </div>

                  {/* Visual QR Verification Stamp */}
                  <div className="hidden md:flex flex-col items-center justify-center border border-slate-400 p-2 bg-slate-50 rounded-sm shrink-0">
                    <QrCode className="h-10 w-10 text-slate-800" />
                    <span className="text-[7px] font-mono font-bold text-slate-700 mt-0.5">CCTNS DIGITAL QR</span>
                    <span className="text-[6px] text-slate-500">Scan to Verify</span>
                  </div>
                </div>

                {/* Sub-Header Metadata Bar in Pure DIV Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4 pt-3 border-t border-slate-300 text-xs font-mono">
                  <div className="bg-slate-100 p-2 border border-slate-300 rounded-sm">
                    <span className="block text-[9px] text-slate-500 uppercase font-bold">FIR Number</span>
                    <span className="font-extrabold text-[#0f2d59]">{firDoc.fir_no}</span>
                  </div>
                  <div className="bg-slate-100 p-2 border border-slate-300 rounded-sm">
                    <span className="block text-[9px] text-slate-500 uppercase font-bold">Case Reference</span>
                    <span className="font-extrabold text-slate-900">{firDoc.case_id}</span>
                  </div>
                  <div className="bg-slate-100 p-2 border border-slate-300 rounded-sm">
                    <span className="block text-[9px] text-slate-500 uppercase font-bold">Registration Date</span>
                    <span className="font-bold text-slate-900">{firDoc.registration_datetime.replace('T', ' ')}</span>
                  </div>
                  <div className="bg-slate-100 p-2 border border-slate-300 rounded-sm">
                    <span className="block text-[9px] text-slate-500 uppercase font-bold">District & Station</span>
                    <span className="font-bold text-slate-900 truncate block">{firDoc.ps_code} / Cyberabad</span>
                  </div>
                </div>
              </div>

              {/* ========================================================= */}
              {/* 1. POLICE STATION DETAILS                                 */}
              {/* ========================================================= */}
              <div className="mb-6 border border-slate-300 rounded-sm overflow-hidden">
                <div className="bg-[#0f2d59] text-white font-bold text-xs uppercase px-3 py-1.5 flex items-center justify-between">
                  <span>1. POLICE STATION DETAILS</span>
                  <span className="text-[10px] font-mono opacity-80">STATION RECORDS</span>
                </div>
                
                <div className="p-3 bg-white grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Police Station Name</label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1">{firDoc.police_station}</div>
                    ) : (
                      <input
                        type="text"
                        value={firDoc.police_station}
                        onChange={(e) => setFirDoc({ ...firDoc, police_station: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Station Code</label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1 font-mono">{firDoc.ps_code}</div>
                    ) : (
                      <input
                        type="text"
                        value={firDoc.ps_code}
                        onChange={(e) => setFirDoc({ ...firDoc, ps_code: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 font-mono focus:bg-white focus:border-blue-600 outline-none"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">District / Commissionerate</label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1">{firDoc.district}</div>
                    ) : (
                      <input
                        type="text"
                        value={firDoc.district}
                        onChange={(e) => setFirDoc({ ...firDoc, district: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">State</label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1">{firDoc.state}</div>
                    ) : (
                      <input
                        type="text"
                        value={firDoc.state}
                        onChange={(e) => setFirDoc({ ...firDoc, state: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">GD Entry No.</label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1 font-mono">{firDoc.gd_entry_no}</div>
                    ) : (
                      <input
                        type="text"
                        value={firDoc.gd_entry_no}
                        onChange={(e) => setFirDoc({ ...firDoc, gd_entry_no: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 font-mono focus:bg-white focus:border-blue-600 outline-none"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">FIR No.</label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1 font-mono">{firDoc.fir_no}</div>
                    ) : (
                      <input
                        type="text"
                        value={firDoc.fir_no}
                        onChange={(e) => setFirDoc({ ...firDoc, fir_no: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 font-mono focus:bg-white focus:border-blue-600 outline-none"
                      />
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Date & Time of Registration</label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1 font-mono">{firDoc.registration_datetime.replace('T', ' ')}</div>
                    ) : (
                      <input
                        type="datetime-local"
                        value={firDoc.registration_datetime}
                        onChange={(e) => setFirDoc({ ...firDoc, registration_datetime: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 font-mono focus:bg-white focus:border-blue-600 outline-none"
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* ========================================================= */}
              {/* 2. COMPLAINANT / INFORMANT DETAILS                        */}
              {/* ========================================================= */}
              <div className="mb-6 border border-slate-300 rounded-sm overflow-hidden">
                <div className="bg-[#0f2d59] text-white font-bold text-xs uppercase px-3 py-1.5 flex items-center justify-between">
                  <span>2. COMPLAINANT / INFORMANT DETAILS</span>
                  <span className="text-[10px] font-mono opacity-80">CITIZEN IDENTITY</span>
                </div>

                <div className="p-3 bg-white grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1">{firDoc.complainant_name}</div>
                    ) : (
                      <input
                        type="text"
                        value={firDoc.complainant_name}
                        onChange={(e) => setFirDoc({ ...firDoc, complainant_name: e.target.value })}
                        placeholder="Complainant name"
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
                        required
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Age & Gender</label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1">{firDoc.complainant_age} Yrs / {firDoc.complainant_gender}</div>
                    ) : (
                      <div className="flex space-x-2">
                        <input
                          type="number"
                          value={firDoc.complainant_age}
                          onChange={(e) => setFirDoc({ ...firDoc, complainant_age: e.target.value })}
                          placeholder="Age"
                          className="w-20 bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
                        />
                        <select
                          value={firDoc.complainant_gender}
                          onChange={(e) => setFirDoc({ ...firDoc, complainant_gender: e.target.value })}
                          className="flex-1 bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
                        >
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Father's / Husband's Name</label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1">{firDoc.complainant_father_husband || 'N/A'}</div>
                    ) : (
                      <input
                        type="text"
                        value={firDoc.complainant_father_husband}
                        onChange={(e) => setFirDoc({ ...firDoc, complainant_father_husband: e.target.value })}
                        placeholder="Father or Husband name"
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Contact Number</label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1 font-mono">{firDoc.complainant_phone}</div>
                    ) : (
                      <input
                        type="text"
                        value={firDoc.complainant_phone}
                        onChange={(e) => setFirDoc({ ...firDoc, complainant_phone: e.target.value })}
                        placeholder="+91 98490 XXXXX"
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 font-mono focus:bg-white focus:border-blue-600 outline-none"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Email Address</label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1">{firDoc.complainant_email || 'N/A'}</div>
                    ) : (
                      <input
                        type="email"
                        value={firDoc.complainant_email}
                        onChange={(e) => setFirDoc({ ...firDoc, complainant_email: e.target.value })}
                        placeholder="email@domain.com"
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Relationship to Incident</label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1">{firDoc.complainant_relation}</div>
                    ) : (
                      <select
                        value={firDoc.complainant_relation}
                        onChange={(e) => setFirDoc({ ...firDoc, complainant_relation: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
                      >
                        <option value="Victim / Aggrieved Party">Victim / Aggrieved Party</option>
                        <option value="Eyewitness">Eyewitness</option>
                        <option value="Informant">Informant</option>
                        <option value="Police Officer on Duty">Police Officer on Duty</option>
                      </select>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Residential / Official Address</label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1">{firDoc.complainant_address}</div>
                    ) : (
                      <input
                        type="text"
                        value={firDoc.complainant_address}
                        onChange={(e) => setFirDoc({ ...firDoc, complainant_address: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Preferred Language</label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1">{firDoc.complainant_language}</div>
                    ) : (
                      <input
                        type="text"
                        value={firDoc.complainant_language}
                        onChange={(e) => setFirDoc({ ...firDoc, complainant_language: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* ========================================================= */}
              {/* 3. INCIDENT DETAILS                                       */}
              {/* ========================================================= */}
              <div className="mb-6 border border-slate-300 rounded-sm overflow-hidden">
                <div className="bg-[#0f2d59] text-white font-bold text-xs uppercase px-3 py-1.5 flex items-center justify-between">
                  <span>3. INCIDENT DETAILS</span>
                  <span className="text-[10px] font-mono opacity-80">CRIME PARTICULARS</span>
                </div>

                <div className="p-3 bg-white space-y-3 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">
                        Date of Incident <span className="text-rose-500">*</span>
                      </label>
                      {isPreviewMode ? (
                        <div className="font-semibold text-slate-900 py-1 font-mono">{firDoc.incident_date}</div>
                      ) : (
                        <input
                          type="date"
                          value={firDoc.incident_date}
                          onChange={(e) => setFirDoc({ ...firDoc, incident_date: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 font-mono focus:bg-white focus:border-blue-600 outline-none"
                          required
                        />
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">
                        Time of Incident <span className="text-rose-500">*</span>
                      </label>
                      {isPreviewMode ? (
                        <div className="font-semibold text-slate-900 py-1 font-mono">{firDoc.incident_time}</div>
                      ) : (
                        <input
                          type="time"
                          value={firDoc.incident_time}
                          onChange={(e) => setFirDoc({ ...firDoc, incident_time: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 font-mono focus:bg-white focus:border-blue-600 outline-none"
                          required
                        />
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Crime Category</label>
                      {isPreviewMode ? (
                        <div className="font-semibold text-[#0f2d59] py-1">{firDoc.crime_category}</div>
                      ) : (
                        <select
                          value={firDoc.crime_category}
                          onChange={(e) => setFirDoc({ ...firDoc, crime_category: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 font-semibold focus:bg-white focus:border-blue-600 outline-none"
                        >
                          {CRIME_CATEGORIES.map((c, i) => (
                            <option key={i} value={c}>{c}</option>
                          ))}
                        </select>
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Crime Subcategory</label>
                      {isPreviewMode ? (
                        <div className="font-semibold text-slate-900 py-1">{firDoc.crime_subcategory}</div>
                      ) : (
                        <input
                          type="text"
                          value={firDoc.crime_subcategory}
                          onChange={(e) => setFirDoc({ ...firDoc, crime_subcategory: e.target.value })}
                          placeholder="Subcategory"
                          className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
                        />
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">
                        Place of Occurrence <span className="text-rose-500">*</span>
                      </label>
                      {isPreviewMode ? (
                        <div className="font-semibold text-slate-900 py-1">{firDoc.place_of_occurrence}</div>
                      ) : (
                        <input
                          type="text"
                          value={firDoc.place_of_occurrence}
                          onChange={(e) => setFirDoc({ ...firDoc, place_of_occurrence: e.target.value })}
                          placeholder="Specific street, landmark or junction"
                          className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
                          required
                        />
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Location Type</label>
                      {isPreviewMode ? (
                        <div className="font-semibold text-slate-900 py-1">{firDoc.location_type}</div>
                      ) : (
                        <input
                          type="text"
                          value={firDoc.location_type}
                          onChange={(e) => setFirDoc({ ...firDoc, location_type: e.target.value })}
                          placeholder="e.g. Highway Checkpost, Commercial Hub, Transit Center"
                          className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
                        />
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Applicable Legal Sections (IPC / BNS & Special Acts)</label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1 font-mono bg-slate-100 p-2 rounded-sm border border-slate-200">
                        {firDoc.applicable_sections}
                      </div>
                    ) : (
                      <input
                        type="text"
                        value={firDoc.applicable_sections}
                        onChange={(e) => setFirDoc({ ...firDoc, applicable_sections: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 font-mono focus:bg-white focus:border-blue-600 outline-none"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">
                      Brief Description / Narrative Statement <span className="text-rose-500">*</span>
                    </label>
                    {isPreviewMode ? (
                      <div className="font-normal text-slate-800 p-3 bg-slate-50 border border-slate-200 rounded-sm leading-relaxed text-xs">
                        {firDoc.incident_description}
                      </div>
                    ) : (
                      <textarea
                        value={firDoc.incident_description}
                        onChange={(e) => setFirDoc({ ...firDoc, incident_description: e.target.value })}
                        rows={3}
                        placeholder="Comprehensive statement of the incident as reported by the complainant..."
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-2 text-xs text-slate-900 focus:bg-white focus:border-blue-600 outline-none"
                        required
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* ========================================================= */}
              {/* 4. MINUTE-BY-MINUTE INCIDENT TIMELINE                     */}
              {/* ========================================================= */}
              <div className="mb-6 border border-slate-300 rounded-sm overflow-hidden">
                <div className="bg-[#0f2d59] text-white font-bold text-xs uppercase px-3 py-1.5 flex items-center justify-between">
                  <span>4. MINUTE-BY-MINUTE INCIDENT TIMELINE</span>
                  {!isPreviewMode && (
                    <button
                      type="button"
                      onClick={addTimelineEvent}
                      className="px-2 py-0.5 rounded bg-sky-500 hover:bg-sky-400 text-white text-[10px] font-bold flex items-center space-x-1"
                    >
                      <Plus className="h-3 w-3" />
                      <span>Add Event</span>
                    </button>
                  )}
                </div>

                <div className="p-3 bg-white space-y-2">
                  <div className="border border-slate-300 rounded-sm overflow-hidden text-xs">
                    {/* Header Row in Pure DIV Grid */}
                    <div className="grid grid-cols-12 bg-slate-100 border-b border-slate-300 font-bold text-[10px] uppercase text-slate-700 py-1.5 px-3">
                      <div className="col-span-2 sm:col-span-2">Time</div>
                      <div className="col-span-9 sm:col-span-9">Sequential Event Reconstruction</div>
                      <div className="col-span-1 text-center">{!isPreviewMode && "Action"}</div>
                    </div>

                    {/* Timeline Event Rows */}
                    {firDoc.timeline_events.map((evt, idx) => (
                      <div 
                        key={idx} 
                        className={`grid grid-cols-12 gap-2 py-2 px-3 items-center border-b border-slate-200 last:border-b-0 ${
                          idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'
                        }`}
                      >
                        <div className="col-span-2 sm:col-span-2 font-mono font-bold text-slate-800">
                          {isPreviewMode ? (
                            <span>{evt.time}</span>
                          ) : (
                            <input
                              type="time"
                              value={evt.time}
                              onChange={(e) => updateTimelineEvent(idx, 'time', e.target.value)}
                              className="w-full bg-white border border-slate-300 rounded-sm p-1 text-xs text-slate-900 font-mono outline-none"
                            />
                          )}
                        </div>

                        <div className="col-span-9 sm:col-span-9 text-slate-800 text-xs">
                          {isPreviewMode ? (
                            <span>{evt.description}</span>
                          ) : (
                            <input
                              type="text"
                              value={evt.description}
                              onChange={(e) => updateTimelineEvent(idx, 'description', e.target.value)}
                              placeholder="Action observed at this minute..."
                              className="w-full bg-white border border-slate-300 rounded-sm p-1 text-xs text-slate-900 outline-none"
                            />
                          )}
                        </div>

                        <div className="col-span-1 text-center">
                          {!isPreviewMode && (
                            <button
                              type="button"
                              onClick={() => removeTimelineEvent(idx)}
                              className="text-slate-400 hover:text-rose-600 transition"
                              title="Delete event"
                            >
                              <Trash2 className="h-3.5 w-3.5 mx-auto" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ========================================================= */}
              {/* 5. ACCUSED / SUSPECT DETAILS (MULTIPLE SUSPECTS)           */}
              {/* ========================================================= */}
              <div className="mb-6 border border-slate-300 rounded-sm overflow-hidden">
                <div className="bg-[#0f2d59] text-white font-bold text-xs uppercase px-3 py-1.5 flex items-center justify-between">
                  <span>5. ACCUSED / SUSPECT DETAILS ({firDoc.suspects.length})</span>
                  {!isPreviewMode && (
                    <button
                      type="button"
                      onClick={addSuspect}
                      className="px-2 py-0.5 rounded bg-sky-500 hover:bg-sky-400 text-white text-[10px] font-bold flex items-center space-x-1"
                    >
                      <Plus className="h-3 w-3" />
                      <span>Add Suspect</span>
                    </button>
                  )}
                </div>

                <div className="p-3 bg-white space-y-4">
                  {firDoc.suspects.map((suspect, idx) => (
                    <div 
                      key={idx} 
                      className="border border-slate-300 rounded-sm p-3 bg-slate-50/50 space-y-3"
                    >
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-[11px] font-extrabold uppercase font-mono text-[#0f2d59]">
                            {idx === 0 ? "PRIMARY SUBJECT (SUSPECT #1)" : `ASSOCIATE SUSPECT #${idx + 1}`}
                          </span>
                          {idx === 0 && (
                            <span className="text-[9px] bg-rose-100 text-rose-700 font-bold px-1.5 py-0.2 rounded border border-rose-300 font-mono">
                              LEAD SUSPECT
                            </span>
                          )}
                        </div>

                        {!isPreviewMode && firDoc.suspects.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeSuspect(idx)}
                            className="text-xs text-rose-600 hover:text-rose-800 font-semibold flex items-center space-x-1"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Remove</span>
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                        <div>
                          <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">
                            Suspect Name {idx === 0 && <span className="text-rose-500">*</span>}
                          </label>
                          {isPreviewMode ? (
                            <div className="font-bold text-slate-900 py-1">{suspect.name || 'Unknown'}</div>
                          ) : (
                            <input
                              type="text"
                              value={suspect.name}
                              onChange={(e) => updateSuspect(idx, 'name', e.target.value)}
                              placeholder="Full Name"
                              className="w-full bg-white border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:border-blue-600 outline-none"
                              required={idx === 0}
                            />
                          )}
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Alias / Code Name</label>
                          {isPreviewMode ? (
                            <div className="font-semibold text-slate-900 py-1">{suspect.alias || 'N/A'}</div>
                          ) : (
                            <input
                              type="text"
                              value={suspect.alias}
                              onChange={(e) => updateSuspect(idx, 'alias', e.target.value)}
                              placeholder="Street Alias"
                              className="w-full bg-white border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:border-blue-600 outline-none"
                            />
                          )}
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Age / Approx Age</label>
                          {isPreviewMode ? (
                            <div className="font-semibold text-slate-900 py-1">{suspect.age || suspect.approx_age || 'N/A'}</div>
                          ) : (
                            <input
                              type="text"
                              value={suspect.age}
                              onChange={(e) => updateSuspect(idx, 'age', e.target.value)}
                              placeholder="e.g. 35 or 30-35"
                              className="w-full bg-white border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:border-blue-600 outline-none"
                            />
                          )}
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Gender</label>
                          {isPreviewMode ? (
                            <div className="font-semibold text-slate-900 py-1">{suspect.gender}</div>
                          ) : (
                            <select
                              value={suspect.gender}
                              onChange={(e) => updateSuspect(idx, 'gender', e.target.value)}
                              className="w-full bg-white border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:border-blue-600 outline-none"
                            >
                              <option value="Male">Male</option>
                              <option value="Female">Female</option>
                              <option value="Other">Other</option>
                              <option value="Unknown">Unknown</option>
                            </select>
                          )}
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Phone / Burner SIM</label>
                          {isPreviewMode ? (
                            <div className="font-semibold text-slate-900 py-1 font-mono">{suspect.phone || 'N/A'}</div>
                          ) : (
                            <input
                              type="text"
                              value={suspect.phone}
                              onChange={(e) => updateSuspect(idx, 'phone', e.target.value)}
                              placeholder="+91 98201 44810"
                              className="w-full bg-white border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 font-mono focus:border-blue-600 outline-none"
                            />
                          )}
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">National ID / Aadhaar</label>
                          {isPreviewMode ? (
                            <div className="font-semibold text-slate-900 py-1 font-mono">{suspect.national_id || 'N/A'}</div>
                          ) : (
                            <input
                              type="text"
                              value={suspect.national_id}
                              onChange={(e) => updateSuspect(idx, 'national_id', e.target.value)}
                              placeholder="4592-8819-2041"
                              className="w-full bg-white border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 font-mono focus:border-blue-600 outline-none"
                            />
                          )}
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Syndicate Role</label>
                          {isPreviewMode ? (
                            <div className="font-semibold text-slate-900 py-1">{suspect.role}</div>
                          ) : (
                            <input
                              type="text"
                              value={suspect.role}
                              onChange={(e) => updateSuspect(idx, 'role', e.target.value)}
                              placeholder="e.g. Hawala Broker, Lookout"
                              className="w-full bg-white border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:border-blue-600 outline-none"
                            />
                          )}
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Linked Bank Account</label>
                          {isPreviewMode ? (
                            <div className="font-semibold text-slate-900 py-1 font-mono">{suspect.bank_account || 'N/A'}</div>
                          ) : (
                            <input
                              type="text"
                              value={suspect.bank_account}
                              onChange={(e) => updateSuspect(idx, 'bank_account', e.target.value)}
                              placeholder="HDFC-9918234120"
                              className="w-full bg-white border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 font-mono focus:border-blue-600 outline-none"
                            />
                          )}
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Physical Description</label>
                          {isPreviewMode ? (
                            <div className="font-normal text-slate-800 py-1">{suspect.physical_description || 'N/A'}</div>
                          ) : (
                            <input
                              type="text"
                              value={suspect.physical_description}
                              onChange={(e) => updateSuspect(idx, 'physical_description', e.target.value)}
                              placeholder="Height, build, scars, tattoos, facial hair"
                              className="w-full bg-white border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:border-blue-600 outline-none"
                            />
                          )}
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Clothing / Observed Appearance</label>
                          {isPreviewMode ? (
                            <div className="font-normal text-slate-800 py-1">{suspect.clothing || 'N/A'}</div>
                          ) : (
                            <input
                              type="text"
                              value={suspect.clothing}
                              onChange={(e) => updateSuspect(idx, 'clothing', e.target.value)}
                              placeholder="Jackets, caps, colors, footwear"
                              className="w-full bg-white border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 focus:border-blue-600 outline-none"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ========================================================= */}
              {/* 6. VICTIM / PROPERTY DETAILS                              */}
              {/* ========================================================= */}
              <div className="mb-6 border border-slate-300 rounded-sm overflow-hidden">
                <div className="bg-[#0f2d59] text-white font-bold text-xs uppercase px-3 py-1.5 flex items-center justify-between">
                  <span>6. VICTIM / PROPERTY DETAILS</span>
                  {!isPreviewMode && (
                    <button
                      type="button"
                      onClick={addPropertyItem}
                      className="px-2 py-0.5 rounded bg-sky-500 hover:bg-sky-400 text-white text-[10px] font-bold flex items-center space-x-1"
                    >
                      <Plus className="h-3 w-3" />
                      <span>Add Property Item</span>
                    </button>
                  )}
                </div>

                <div className="p-3 bg-white space-y-3 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Victim Full Name</label>
                      {isPreviewMode ? (
                        <div className="font-semibold text-slate-900 py-1">{firDoc.victim_name}</div>
                      ) : (
                        <input
                          type="text"
                          value={firDoc.victim_name}
                          onChange={(e) => setFirDoc({ ...firDoc, victim_name: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 outline-none"
                        />
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Injury Report</label>
                      {isPreviewMode ? (
                        <div className="font-semibold text-slate-900 py-1">{firDoc.injury_report}</div>
                      ) : (
                        <input
                          type="text"
                          value={firDoc.injury_report}
                          onChange={(e) => setFirDoc({ ...firDoc, injury_report: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 outline-none"
                        />
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Threats / Weapons Used</label>
                      {isPreviewMode ? (
                        <div className="font-semibold text-slate-900 py-1">{firDoc.threats_made}</div>
                      ) : (
                        <input
                          type="text"
                          value={firDoc.threats_made}
                          onChange={(e) => setFirDoc({ ...firDoc, threats_made: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 outline-none"
                        />
                      )}
                    </div>
                  </div>

                  {/* Stolen Property Items List in Pure DIV Grid */}
                  <div className="border border-slate-300 rounded-sm overflow-hidden text-xs">
                    <div className="grid grid-cols-12 bg-slate-100 border-b border-slate-300 font-bold text-[10px] uppercase text-slate-700 py-1.5 px-3">
                      <div className="col-span-4">Property / Stolen Item</div>
                      <div className="col-span-3">Estimated Loss (₹)</div>
                      <div className="col-span-3">Serial / IMEI Identification</div>
                      <div className="col-span-1">Status</div>
                      <div className="col-span-1 text-center">{!isPreviewMode && "Action"}</div>
                    </div>

                    {firDoc.property_items.map((prop, idx) => (
                      <div 
                        key={idx} 
                        className={`grid grid-cols-12 gap-2 py-2 px-3 items-center border-b border-slate-200 last:border-b-0 ${
                          idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'
                        }`}
                      >
                        <div className="col-span-4 font-semibold text-slate-800">
                          {isPreviewMode ? (
                            <span>{prop.item_name}</span>
                          ) : (
                            <input
                              type="text"
                              value={prop.item_name}
                              onChange={(e) => updatePropertyItem(idx, 'item_name', e.target.value)}
                              placeholder="e.g. Gold, Phone, Cash"
                              className="w-full bg-white border border-slate-300 rounded-sm p-1 text-xs text-slate-900 outline-none"
                            />
                          )}
                        </div>

                        <div className="col-span-3 font-mono font-bold text-slate-800">
                          {isPreviewMode ? (
                            <span>₹{Number(prop.estimated_loss || 0).toLocaleString('en-IN')}</span>
                          ) : (
                            <input
                              type="text"
                              value={prop.estimated_loss}
                              onChange={(e) => updatePropertyItem(idx, 'estimated_loss', e.target.value)}
                              placeholder="Value in INR"
                              className="w-full bg-white border border-slate-300 rounded-sm p-1 text-xs text-slate-900 font-mono outline-none"
                            />
                          )}
                        </div>

                        <div className="col-span-3 text-slate-700 font-mono text-[11px]">
                          {isPreviewMode ? (
                            <span>{prop.serial_no || 'N/A'}</span>
                          ) : (
                            <input
                              type="text"
                              value={prop.serial_no}
                              onChange={(e) => updatePropertyItem(idx, 'serial_no', e.target.value)}
                              placeholder="IMEI or Serial"
                              className="w-full bg-white border border-slate-300 rounded-sm p-1 text-xs text-slate-900 font-mono outline-none"
                            />
                          )}
                        </div>

                        <div className="col-span-1 text-[11px] font-bold text-amber-700">
                          {prop.status}
                        </div>

                        <div className="col-span-1 text-center">
                          {!isPreviewMode && (
                            <button
                              type="button"
                              onClick={() => removePropertyItem(idx)}
                              className="text-slate-400 hover:text-rose-600 transition"
                            >
                              <Trash2 className="h-3.5 w-3.5 mx-auto" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ========================================================= */}
              {/* 7. WITNESS DETAILS (MULTIPLE WITNESSES)                   */}
              {/* ========================================================= */}
              <div className="mb-6 border border-slate-300 rounded-sm overflow-hidden">
                <div className="bg-[#0f2d59] text-white font-bold text-xs uppercase px-3 py-1.5 flex items-center justify-between">
                  <span>7. WITNESS DETAILS ({firDoc.witnesses.length})</span>
                  {!isPreviewMode && (
                    <button
                      type="button"
                      onClick={addWitness}
                      className="px-2 py-0.5 rounded bg-sky-500 hover:bg-sky-400 text-white text-[10px] font-bold flex items-center space-x-1"
                    >
                      <Plus className="h-3 w-3" />
                      <span>Add Witness</span>
                    </button>
                  )}
                </div>

                <div className="p-3 bg-white space-y-3">
                  {firDoc.witnesses.map((wit, idx) => (
                    <div key={idx} className="border border-slate-200 rounded-sm p-3 bg-slate-50/50 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#0f2d59]">Witness #{idx + 1}</span>
                        {!isPreviewMode && (
                          <button
                            type="button"
                            onClick={() => removeWitness(idx)}
                            className="text-xs text-rose-600 hover:text-rose-800 flex items-center space-x-1"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Remove</span>
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Witness Full Name</label>
                          {isPreviewMode ? (
                            <div className="font-semibold text-slate-900 py-1">{wit.name}</div>
                          ) : (
                            <input
                              type="text"
                              value={wit.name}
                              onChange={(e) => updateWitness(idx, 'name', e.target.value)}
                              placeholder="Witness Name"
                              className="w-full bg-white border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 outline-none"
                            />
                          )}
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Contact Number</label>
                          {isPreviewMode ? (
                            <div className="font-semibold text-slate-900 py-1 font-mono">{wit.contact}</div>
                          ) : (
                            <input
                              type="text"
                              value={wit.contact}
                              onChange={(e) => updateWitness(idx, 'contact', e.target.value)}
                              placeholder="+91 98480 XXXXX"
                              className="w-full bg-white border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 font-mono outline-none"
                            />
                          )}
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Address</label>
                          {isPreviewMode ? (
                            <div className="font-semibold text-slate-900 py-1">{wit.address}</div>
                          ) : (
                            <input
                              type="text"
                              value={wit.address}
                              onChange={(e) => updateWitness(idx, 'address', e.target.value)}
                              placeholder="Station or residential address"
                              className="w-full bg-white border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 outline-none"
                            />
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Eyewitness Statement</label>
                        {isPreviewMode ? (
                          <div className="text-slate-800 py-1 bg-white p-2 border border-slate-200 rounded-sm">{wit.statement}</div>
                        ) : (
                          <textarea
                            value={wit.statement}
                            onChange={(e) => updateWitness(idx, 'statement', e.target.value)}
                            rows={2}
                            placeholder="Statement of facts as witnessed by the individual..."
                            className="w-full bg-white border border-slate-300 rounded-sm p-2 text-xs text-slate-900 outline-none"
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ========================================================= */}
              {/* 8. VEHICLE DETAILS (AS REPORTED)                          */}
              {/* ========================================================= */}
              <div className="mb-6 border border-slate-300 rounded-sm overflow-hidden">
                <div className="bg-[#0f2d59] text-white font-bold text-xs uppercase px-3 py-1.5 flex items-center justify-between">
                  <span>8. VEHICLE DETAILS (AS REPORTED)</span>
                  <span className="text-[10px] font-mono opacity-80">VAHAN REGISTRY COMPATIBLE</span>
                </div>

                <div className="p-3 bg-white grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Vehicle Type</label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1">{firDoc.vehicle_type}</div>
                    ) : (
                      <input
                        type="text"
                        value={firDoc.vehicle_type}
                        onChange={(e) => setFirDoc({ ...firDoc, vehicle_type: e.target.value })}
                        placeholder="e.g. SUV, Motorcycle, Truck"
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 outline-none"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Colour</label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1">{firDoc.vehicle_colour}</div>
                    ) : (
                      <input
                        type="text"
                        value={firDoc.vehicle_colour}
                        onChange={(e) => setFirDoc({ ...firDoc, vehicle_colour: e.target.value })}
                        placeholder="e.g. Metallic Black"
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 outline-none"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Registration Number (Plate)</label>
                    {isPreviewMode ? (
                      <div className="font-extrabold text-[#0f2d59] py-1 font-mono">{firDoc.vehicle_plate || 'N/A'}</div>
                    ) : (
                      <input
                        type="text"
                        value={firDoc.vehicle_plate}
                        onChange={(e) => setFirDoc({ ...firDoc, vehicle_plate: e.target.value.toUpperCase() })}
                        placeholder="TS09-EA-4412"
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 font-mono font-bold uppercase outline-none"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Make / Model</label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1">{firDoc.vehicle_make_model}</div>
                    ) : (
                      <input
                        type="text"
                        value={firDoc.vehicle_make_model}
                        onChange={(e) => setFirDoc({ ...firDoc, vehicle_make_model: e.target.value })}
                        placeholder="Toyota Fortuner"
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 outline-none"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Registered Owner (if known)</label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1">{firDoc.vehicle_owner}</div>
                    ) : (
                      <input
                        type="text"
                        value={firDoc.vehicle_owner}
                        onChange={(e) => setFirDoc({ ...firDoc, vehicle_owner: e.target.value })}
                        placeholder="Owner name or front company"
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 outline-none"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Distinguishing Identifiers</label>
                    {isPreviewMode ? (
                      <div className="font-semibold text-slate-900 py-1">{firDoc.vehicle_identifiers}</div>
                    ) : (
                      <input
                        type="text"
                        value={firDoc.vehicle_identifiers}
                        onChange={(e) => setFirDoc({ ...firDoc, vehicle_identifiers: e.target.value })}
                        placeholder="Scratches, tinted glass, stickers"
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 outline-none"
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* ========================================================= */}
              {/* 9. EVIDENCE / DIGITAL EVIDENCE (WITH CLASSIFICATION)      */}
              {/* ========================================================= */}
              <div className="mb-6 border border-slate-300 rounded-sm overflow-hidden">
                <div className="bg-[#0f2d59] text-white font-bold text-xs uppercase px-3 py-1.5 flex items-center justify-between">
                  <span>9. EVIDENCE / DIGITAL EVIDENCE ({firDoc.evidence_items.length})</span>
                  {!isPreviewMode && (
                    <button
                      type="button"
                      onClick={addEvidenceItem}
                      className="px-2 py-0.5 rounded bg-sky-500 hover:bg-sky-400 text-white text-[10px] font-bold flex items-center space-x-1"
                    >
                      <Plus className="h-3 w-3" />
                      <span>Add Evidence Item</span>
                    </button>
                  )}
                </div>

                <div className="p-3 bg-white space-y-3">
                  <div className="border border-slate-300 rounded-sm overflow-hidden text-xs">
                    {/* Header in Pure DIV Grid */}
                    <div className="grid grid-cols-12 bg-slate-100 border-b border-slate-300 font-bold text-[10px] uppercase text-slate-700 py-1.5 px-3">
                      <div className="col-span-2">Evidence Type</div>
                      <div className="col-span-4">Description & Chain of Custody</div>
                      <div className="col-span-2">Ref ID / Source</div>
                      <div className="col-span-3">Evidence Classification</div>
                      <div className="col-span-1 text-center">{!isPreviewMode && "Action"}</div>
                    </div>

                    {/* Evidence Rows */}
                    {firDoc.evidence_items.map((evd, idx) => {
                      const badgeColor =
                        evd.classification === 'VERIFIED POLICE RECORD'
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : evd.classification === 'AI-GENERATED LEAD'
                          ? 'bg-amber-100 text-amber-800 border-amber-300'
                          : evd.classification === 'UNVERIFIED PUBLIC REPORT'
                          ? 'bg-purple-100 text-purple-800 border-purple-300'
                          : 'bg-slate-200 text-slate-800 border-slate-300';

                      return (
                        <div 
                          key={idx} 
                          className={`grid grid-cols-12 gap-2 py-2.5 px-3 items-center border-b border-slate-200 last:border-b-0 ${
                            idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'
                          }`}
                        >
                          <div className="col-span-2 font-bold text-slate-800">
                            {isPreviewMode ? (
                              <span>{evd.type}</span>
                            ) : (
                              <select
                                value={evd.type}
                                onChange={(e) => updateEvidenceItem(idx, 'type', e.target.value)}
                                className="w-full bg-white border border-slate-300 rounded-sm p-1 text-xs text-slate-900 outline-none"
                              >
                                <option value="CCTV Footage">CCTV Footage</option>
                                <option value="Call Detail Records">Call Detail Records</option>
                                <option value="Bank Transaction">Bank Transaction</option>
                                <option value="Mobile Phone Tracking">Mobile Phone Tracking</option>
                                <option value="Physical Evidence">Physical Evidence</option>
                                <option value="Document">Document</option>
                                <option value="Social Media">Social Media</option>
                                <option value="Email / Communication">Email / Communication</option>
                                <option value="Photograph">Photograph</option>
                                <option value="Other">Other</option>
                              </select>
                            )}
                          </div>

                          <div className="col-span-4 text-slate-800 text-xs">
                            {isPreviewMode ? (
                              <span>{evd.description}</span>
                            ) : (
                              <input
                                type="text"
                                value={evd.description}
                                onChange={(e) => updateEvidenceItem(idx, 'description', e.target.value)}
                                placeholder="Details of evidence & seizure"
                                className="w-full bg-white border border-slate-300 rounded-sm p-1 text-xs text-slate-900 outline-none"
                              />
                            )}
                          </div>

                          <div className="col-span-2 font-mono text-[11px] text-slate-600">
                            {isPreviewMode ? (
                              <div>
                                <span className="font-bold text-slate-800 block">{evd.reference_id}</span>
                                <span className="text-[10px] text-slate-500 truncate block">{evd.source}</span>
                              </div>
                            ) : (
                              <div className="space-y-1">
                                <input
                                  type="text"
                                  value={evd.reference_id}
                                  onChange={(e) => updateEvidenceItem(idx, 'reference_id', e.target.value)}
                                  placeholder="Ref ID"
                                  className="w-full bg-white border border-slate-300 rounded-sm p-0.5 text-[11px] font-mono outline-none"
                                />
                                <input
                                  type="text"
                                  value={evd.source}
                                  onChange={(e) => updateEvidenceItem(idx, 'source', e.target.value)}
                                  placeholder="Source location"
                                  className="w-full bg-white border border-slate-300 rounded-sm p-0.5 text-[10px] outline-none"
                                />
                              </div>
                            )}
                          </div>

                          <div className="col-span-3">
                            {isPreviewMode ? (
                              <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border inline-block ${badgeColor}`}>
                                {evd.classification}
                              </span>
                            ) : (
                              <select
                                value={evd.classification}
                                onChange={(e) => updateEvidenceItem(idx, 'classification', e.target.value)}
                                className={`w-full text-[10px] font-mono font-bold border rounded-sm p-1 outline-none ${badgeColor}`}
                              >
                                <option value="RECORDED FACT">RECORDED FACT</option>
                                <option value="VERIFIED POLICE RECORD">VERIFIED POLICE RECORD</option>
                                <option value="AI-GENERATED LEAD">AI-GENERATED LEAD</option>
                                <option value="UNVERIFIED PUBLIC REPORT">UNVERIFIED PUBLIC REPORT</option>
                              </select>
                            )}
                          </div>

                          <div className="col-span-1 text-center">
                            {!isPreviewMode && (
                              <button
                                type="button"
                                onClick={() => removeEvidenceItem(idx)}
                                className="text-slate-400 hover:text-rose-600 transition"
                              >
                                <Trash2 className="h-3.5 w-3.5 mx-auto" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* ========================================================= */}
              {/* 10. ACTION TAKEN                                          */}
              {/* ========================================================= */}
              <div className="mb-6 border border-slate-300 rounded-sm overflow-hidden">
                <div className="bg-[#0f2d59] text-white font-bold text-xs uppercase px-3 py-1.5 flex items-center justify-between">
                  <span>10. ACTION TAKEN</span>
                  <span className="text-[10px] font-mono opacity-80">INVESTIGATION ORDERS</span>
                </div>

                <div className="p-3 bg-white space-y-3 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">FIR Registered By</label>
                      {isPreviewMode ? (
                        <div className="font-semibold text-slate-900 py-1">{firDoc.registered_by}</div>
                      ) : (
                        <input
                          type="text"
                          value={firDoc.registered_by}
                          onChange={(e) => setFirDoc({ ...firDoc, registered_by: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 outline-none"
                        />
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Investigating Officer (IO)</label>
                      {isPreviewMode ? (
                        <div className="font-semibold text-[#0f2d59] py-1">{firDoc.investigating_officer}</div>
                      ) : (
                        <input
                          type="text"
                          value={firDoc.investigating_officer}
                          onChange={(e) => setFirDoc({ ...firDoc, investigating_officer: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 font-bold outline-none"
                        />
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Case Status</label>
                      {isPreviewMode ? (
                        <div className="font-semibold text-emerald-800 py-1">{firDoc.case_status}</div>
                      ) : (
                        <input
                          type="text"
                          value={firDoc.case_status}
                          onChange={(e) => setFirDoc({ ...firDoc, case_status: e.target.value })}
                          className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 outline-none"
                        />
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Initial Action Taken on Cognizance</label>
                    {isPreviewMode ? (
                      <div className="text-slate-800 py-1 bg-slate-50 p-2 border border-slate-200 rounded-sm">{firDoc.initial_action_taken}</div>
                    ) : (
                      <input
                        type="text"
                        value={firDoc.initial_action_taken}
                        onChange={(e) => setFirDoc({ ...firDoc, initial_action_taken: e.target.value })}
                        placeholder="Immediate tactical actions initiated..."
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-1.5 text-xs text-slate-900 outline-none"
                      />
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">Officer Intake Remarks</label>
                    {isPreviewMode ? (
                      <div className="text-slate-800 py-1 bg-slate-50 p-2 border border-slate-200 rounded-sm">{firDoc.officer_remarks}</div>
                    ) : (
                      <textarea
                        value={firDoc.officer_remarks}
                        onChange={(e) => setFirDoc({ ...firDoc, officer_remarks: e.target.value })}
                        rows={2}
                        className="w-full bg-slate-50 border border-slate-300 rounded-sm p-2 text-xs text-slate-900 outline-none"
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* ========================================================= */}
              {/* 11. ADDITIONAL INFORMATION                                */}
              {/* ========================================================= */}
              <div className="mb-6 border border-slate-300 rounded-sm overflow-hidden">
                <div className="bg-[#0f2d59] text-white font-bold text-xs uppercase px-3 py-1.5 flex items-center justify-between">
                  <span>11. ADDITIONAL INFORMATION</span>
                  <span className="text-[10px] font-mono opacity-80">INTELLIGENCE FIELD NOTES</span>
                </div>

                <div className="p-3 bg-white text-xs">
                  <label className="block text-[10px] font-bold uppercase text-slate-600 mb-0.5">
                    Informant Statements, Circumstantial Findings & Cross-Case Links
                  </label>
                  {isPreviewMode ? (
                    <div className="text-slate-800 py-1 bg-slate-50 p-3 border border-slate-200 rounded-sm leading-relaxed whitespace-pre-wrap">
                      {firDoc.additional_info || "No supplementary remarks recorded."}
                    </div>
                  ) : (
                    <textarea
                      value={firDoc.additional_info}
                      onChange={(e) => setFirDoc({ ...firDoc, additional_info: e.target.value })}
                      rows={3}
                      placeholder="Record confidential informant data, suspect modus operandi, or inter-state nexus leads..."
                      className="w-full bg-slate-50 border border-slate-300 rounded-sm p-2 text-xs text-slate-900 outline-none"
                    />
                  )}
                </div>
              </div>

              {/* ========================================================= */}
              {/* 12. DECLARATION & SIGNATURES                              */}
              {/* ========================================================= */}
              <div className="mb-6 border border-slate-300 rounded-sm overflow-hidden">
                <div className="bg-[#0f2d59] text-white font-bold text-xs uppercase px-3 py-1.5 flex items-center justify-between">
                  <span>12. DECLARATION</span>
                  <span className="text-[10px] font-mono opacity-80">VERIFICATION CLAUSE</span>
                </div>

                <div className="p-4 bg-white space-y-4 text-xs">
                  {/* Legal Text */}
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-sm text-slate-700 italic leading-relaxed text-xs">
                    "I confirm that the information recorded in this FIR is based on the statement/information provided and recorded to the best of my knowledge. It has been read over to the complainant / informant and confirmed as true and correct."
                  </div>

                  {/* Signatures & Seal Block in Pure DIV Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
                    {/* Complainant Signature */}
                    <div className="border border-slate-300 p-3 rounded-sm text-center bg-slate-50/50 flex flex-col justify-between h-32">
                      <span className="text-[10px] uppercase font-bold text-slate-600 block">Complainant / Informant Signature</span>
                      <div className="font-serif italic text-base text-slate-800 font-bold my-auto">
                        {firDoc.complainant_name}
                      </div>
                      <span className="text-[9px] font-mono text-slate-500 border-t border-slate-300 pt-1">
                        Date: {firDoc.declaration_date}
                      </span>
                    </div>

                    {/* Officer-in-Charge Signature */}
                    <div className="border border-slate-300 p-3 rounded-sm text-center bg-slate-50/50 flex flex-col justify-between h-32">
                      <span className="text-[10px] uppercase font-bold text-slate-600 block">Officer-in-Charge / SHO</span>
                      <div className="font-serif italic text-base text-[#0f2d59] font-bold my-auto">
                        {firDoc.sho_name}
                      </div>
                      <span className="text-[9px] font-mono text-slate-500 border-t border-slate-300 pt-1">
                        Badge: {firDoc.sho_badge} | Date: {firDoc.declaration_date}
                      </span>
                    </div>

                    {/* Official Police Seal Stamp */}
                    <div className="border-2 border-dashed border-[#0f2d59]/40 p-2 rounded-sm text-center flex flex-col items-center justify-center bg-[#0f2d59]/5 h-32">
                      <div className="h-14 w-14 rounded-full border-2 border-[#0f2d59] p-0.5 flex flex-col items-center justify-center text-center">
                        <span className="text-[6px] font-bold uppercase text-[#0f2d59] leading-tight">TELANGANA POLICE</span>
                        <Shield className="h-4 w-4 text-[#0f2d59] my-0.5" />
                        <span className="text-[5px] font-mono text-[#0f2d59] leading-none">STATION SEAL</span>
                      </div>
                      <span className="text-[8px] font-bold uppercase tracking-wider text-[#0f2d59] mt-1">
                        VERIFIED CCTNS ENTRY
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* DOCUMENT FOOTER & DEMO DISCLAIMER */}
              <div className="border-t-2 border-slate-800 pt-3 flex flex-col sm:flex-row items-center justify-between text-[9px] font-mono text-slate-500 gap-2">
                <div>
                  TELANGANA STATE POLICE // CRIME & CRIMINAL TRACKING NETWORK & SYSTEMS (CCTNS)
                </div>
                <div className="text-right">
                  DEMO / EDUCATIONAL SIMULATION (SIH-189) — NOT AN OFFICIAL COURT DOCUMENT
                </div>
              </div>
            </div>

            {/* Bottom Floating Action Toolbar (Hidden during print) */}
            <div className="max-w-5xl mx-auto flex items-center justify-end space-x-3 pt-2 pb-6 print:hidden">
              <button
                type="button"
                onClick={() => setIsPreviewMode(!isPreviewMode)}
                className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-850 text-slate-300 text-xs font-bold transition flex items-center space-x-1.5"
              >
                {isPreviewMode ? (
                  <>
                    <Edit3 className="h-4 w-4 text-sky-400" />
                    <span>Return to Edit Mode</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4 text-amber-400" />
                    <span>Preview Document Layout</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-850 text-slate-200 text-xs font-bold transition flex items-center space-x-1.5"
              >
                <Printer className="h-4 w-4 text-sky-400" />
                <span>Print Official FIR</span>
              </button>

              <button
                type="button"
                onClick={handleManualSubmit}
                disabled={formSubmitting}
                className="px-6 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 transition flex items-center space-x-2 disabled:opacity-50 font-mono"
              >
                {formSubmitting ? (
                  <>
                    <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Recording FIR & Recalculating Graph...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Record FIR & Update Live Network</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: BULK CSV INGESTION (13 TABLES)                     */}
        {/* ========================================================= */}
        {activeTab === 'bulk' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <Database className="h-5 w-5 text-sky-400" />
                  <span className="text-sm font-bold text-slate-200 uppercase tracking-wider font-mono">
                    13-Relational Dataset Bulk Ingestion Portal
                  </span>
                </div>
                <span className="text-xs text-slate-400 font-mono">
                  Supported: CSV Format (UTF-8)
                </span>
              </div>

              <form onSubmit={handleBulkUpload} className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Select Target Dataset Table
                  </label>
                  <select
                    value={selectedTable}
                    onChange={(e) => setSelectedTable(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-sky-500"
                  >
                    {SUPPORTED_TABLES.map((tbl) => (
                      <option key={tbl.id} value={tbl.id}>
                        {tbl.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* File Upload Drop Zone */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">
                    Upload Table File (.csv)
                  </label>
                  <div className="border-2 border-dashed border-slate-800 hover:border-sky-500/50 rounded-2xl p-8 text-center transition-colors bg-slate-950/50 relative">
                    <input
                      type="file"
                      accept=".csv"
                      onChange={(e) => setUploadFile(e.target.files[0])}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <UploadCloud className="h-10 w-10 text-sky-400 mx-auto mb-3" />
                    <div className="text-sm font-bold text-slate-200">
                      {uploadFile ? uploadFile.name : "Choose CSV file or drag and drop"}
                    </div>
                    <p className="text-xs text-slate-500 mt-1 font-mono">
                      {uploadFile
                        ? `${(uploadFile.size / 1024).toFixed(1)} KB ready for normalization`
                        : "Runs RapidFuzz entity resolution, E.164 phone normalization, and graph build"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-end pt-4 border-t border-slate-800">
                  <button
                    type="submit"
                    disabled={ingesting || !uploadFile}
                    className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-lg shadow-sky-600/30 transition flex items-center space-x-2 disabled:opacity-50"
                  >
                    {ingesting ? (
                      <>
                        <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Resolving Entities & Ingesting...</span>
                      </>
                    ) : (
                      <>
                        <Layers className="h-4 w-4" />
                        <span>Normalize & Ingest Table</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Ingestion History & Resolution Log in Pure DIV Grid */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-850">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
                  Real-Time Ingestion Logs & Entity Resolution Metrics
                </h3>
                <span className="text-xs font-mono text-slate-500">
                  {ingestLogs.length} batch runs recorded
                </span>
              </div>

              {ingestLogs.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-xs">
                  No batches ingested in this active session. Upload a CSV above to inspect live entity resolution statistics.
                </div>
              ) : (
                <div className="space-y-3">
                  {ingestLogs.map((log, idx) => (
                    <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                      {/* Log Header DIV Grid */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-xs font-bold text-slate-200">{log.filename}</span>
                          <span className="text-[10px] font-mono bg-slate-800 text-slate-300 px-2 py-0.5 rounded">
                            {log.table_type}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/30">
                          Confidence: {log.resolution_confidence}% (Automated Lead)
                        </span>
                      </div>

                      {/* Metrics Card DIV Grid */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-slate-850">
                        <div className="bg-slate-900/60 p-2 rounded-lg text-center">
                          <span className="block text-[10px] font-mono text-slate-500 uppercase">Total Rows</span>
                          <span className="font-mono font-bold text-sm text-slate-200">{log.total_rows}</span>
                        </div>
                        <div className="bg-slate-900/60 p-2 rounded-lg text-center">
                          <span className="block text-[10px] font-mono text-slate-500 uppercase">Normalized</span>
                          <span className="font-mono font-bold text-sm text-sky-400">{log.normalized_rows}</span>
                        </div>
                        <div className="bg-slate-900/60 p-2 rounded-lg text-center">
                          <span className="block text-[10px] font-mono text-slate-500 uppercase">Duplicates</span>
                          <span className="font-mono font-bold text-sm text-amber-400">{log.duplicates_discarded}</span>
                        </div>
                        <div className="bg-slate-900/60 p-2 rounded-lg text-center">
                          <span className="block text-[10px] font-mono text-slate-500 uppercase">Merged Nodes</span>
                          <span className="font-mono font-bold text-sm text-emerald-400">{log.entities_merged}</span>
                        </div>
                      </div>

                      {/* Detail Messages */}
                      <div className="space-y-1">
                        {log.messages.map((m, mIdx) => (
                          <div key={mIdx} className="text-[11px] font-mono text-slate-400 flex items-center space-x-1.5">
                            <span className="h-1 w-1 rounded-full bg-sky-400 shrink-0" />
                            <span>{m}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: PUBLIC REPORTS VERIFICATION QUEUE                  */}
        {/* ========================================================= */}
        {activeTab === 'verification' && (
          <div className="max-w-5xl mx-auto space-y-4">
            {/* Quarantine Security Notice */}
            <div className="bg-amber-950/30 border border-amber-500/40 rounded-xl p-4 flex items-start space-x-3 text-amber-200">
              <ShieldAlert className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="flex-1 text-xs">
                <span className="font-bold uppercase tracking-wider font-mono">
                  Quarantine Isolation Mandate:
                </span>{' '}
                These citizen reports are held strictly in the isolated Public Reports Store. They{' '}
                <strong>DO NOT</strong> modify official FIR registries or appear on the investigation network graph until you explicitly review and click{' '}
                <strong className="text-emerald-300">Convert to Official FIR</strong>.
              </div>
            </div>

            {/* Action notification */}
            {actionSuccessMsg && (
              <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-xl p-3 flex items-center space-x-2 text-emerald-300 text-xs font-mono">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>{actionSuccessMsg}</span>
              </div>
            )}

            {/* Filters & Search Toolbar in Pure DIV Grid */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                {/* Search */}
                <div className="relative flex-1 min-w-[240px]">
                  <Search className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search by report ID (TRD-2026-...), citizen name, location, or keyword..."
                    value={reportSearchQuery}
                    onChange={(e) => setReportSearchQuery(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>

                {/* Refresh */}
                <button
                  onClick={fetchReports}
                  disabled={reportsLoading}
                  className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition flex items-center space-x-1.5 text-xs font-mono"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${reportsLoading ? 'animate-spin' : ''}`} />
                  <span>Refresh Queue</span>
                </button>
              </div>

              {/* Status Filter Buttons */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                {['ALL', 'SUBMITTED', 'UNDER_REVIEW', 'NEEDS_INFORMATION', 'VERIFIED', 'CONVERTED_TO_FIR', 'REJECTED'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1 rounded-lg transition-colors ${
                      statusFilter === st
                        ? 'bg-amber-600 text-white font-bold'
                        : 'bg-slate-850 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    {st.replace(/_/g, ' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* Quarantined Reports List in Pure DIV Grid */}
            {reportsLoading && (
              <div className="p-12 text-center text-slate-400 font-mono text-xs">
                <div className="h-6 w-6 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                Loading quarantined citizen reports...
              </div>
            )}

            {!reportsLoading && filteredReports.length === 0 && (
              <div className="p-12 text-center text-slate-500 font-mono text-xs bg-slate-900/40 rounded-xl border border-slate-800">
                No quarantined reports found matching active criteria.
              </div>
            )}

            {!reportsLoading && filteredReports.length > 0 && (
              <div className="space-y-4">
                {filteredReports.map((rep) => {
                  const isActing = actionLoadingId === rep.report_id;
                  const priorityBg =
                    rep.priority === 'CRITICAL'
                      ? 'bg-rose-950/50 text-rose-300 border-rose-500/40'
                      : rep.priority === 'HIGH'
                      ? 'bg-amber-950/50 text-amber-300 border-amber-500/40'
                      : 'bg-sky-950/50 text-sky-300 border-sky-500/40';

                  const statusColor =
                    rep.verification_status === 'CONVERTED_TO_FIR'
                      ? 'bg-indigo-950/70 text-indigo-300 border-indigo-500/40'
                      : rep.verification_status === 'VERIFIED'
                      ? 'bg-emerald-950/70 text-emerald-300 border-emerald-500/40'
                      : rep.verification_status === 'REJECTED'
                      ? 'bg-slate-850 text-slate-400 border-slate-700'
                      : 'bg-amber-950/70 text-amber-300 border-amber-500/40';

                  return (
                    <div
                      key={rep.report_id}
                      className="bg-slate-900/80 border border-slate-800 hover:border-slate-700 rounded-xl p-4 space-y-3 transition shadow-lg"
                    >
                      {/* Top Bar: ID, Date, Priority, Status in Pure DIV Grid */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-850">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-sm font-extrabold text-sky-400">
                            {rep.report_id}
                          </span>
                          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${priorityBg}`}>
                            PRIORITY: {rep.priority}
                          </span>
                          {rep.validation_status?.is_duplicate && (
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40">
                              ⚠ DUPLICATE DETECTED
                            </span>
                          )}
                        </div>

                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-slate-400 font-mono">
                            {rep.submitted_at?.slice(0, 16).replace('T', ' ')}
                          </span>
                          <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border uppercase ${statusColor}`}>
                            {rep.verification_status.replace(/_/g, ' ')}
                          </span>
                        </div>
                      </div>

                      {/* Category & Location */}
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 font-mono">
                        <div>
                          <span className="text-slate-500">Category: </span>
                          <strong className="text-slate-200">{rep.crime_category}</strong>
                        </div>
                        <div>
                          <span className="text-slate-500">Location: </span>
                          <span className="text-slate-200">{rep.location}</span>
                        </div>
                      </div>

                      {/* Citizen Narrative */}
                      <div className="bg-slate-950/70 border border-slate-855 rounded-lg p-3 text-xs text-slate-200 leading-relaxed">
                        {rep.description}
                      </div>

                      {/* Suspect & Vehicle Details (Pure DIV Grid) */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
                        <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850">
                          <span className="text-[10px] text-slate-500 uppercase block">Reporter</span>
                          <span className="font-bold text-slate-300">{rep.reporter_name}</span>
                          <div className="flex items-center space-x-1 mt-0.5">
                            <span className="text-[11px] text-slate-400">{rep.contact_number}</span>
                            {rep.contact_verified && (
                              <span className="text-[9px] text-emerald-400 font-bold bg-emerald-950 px-1 py-0.2 rounded border border-emerald-500/30">
                                OTP VERIFIED
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850">
                          <span className="text-[10px] text-slate-500 uppercase block">Suspect Identified</span>
                          <span className="font-bold text-amber-300">
                            {rep.suspect_information || 'Not Specified by Citizen'}
                          </span>
                        </div>

                        <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850">
                          <span className="text-[10px] text-slate-500 uppercase block">Vehicle Sighted</span>
                          <span className="font-bold text-sky-300">
                            {rep.vehicle_information || 'No Vehicle Mentioned'}
                          </span>
                        </div>
                      </div>

                      {/* Priority Factor Reasoning Chips */}
                      {rep.priority_reasons?.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          <span className="text-[10px] font-mono text-slate-500">Urgency Triggers:</span>
                          {rep.priority_reasons.map((reason, idx) => (
                            <span
                              key={idx}
                              className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/30"
                            >
                              ⚡ {reason}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Rejection / Converted Case info */}
                      {rep.created_case_id && (
                        <div className="bg-indigo-950/40 border border-indigo-500/40 rounded-lg p-2.5 text-xs text-indigo-300 font-mono flex items-center justify-between">
                          <span>Converted into official Case Reference:</span>
                          <strong className="text-white text-sm">{rep.created_case_id}</strong>
                        </div>
                      )}

                      {rep.rejection_reason && (
                        <div className="bg-rose-950/30 border border-rose-500/40 rounded-lg p-2 text-xs text-rose-300 font-mono">
                          Rejection Reason: {rep.rejection_reason}
                        </div>
                      )}

                      {/* Constable Action Buttons */}
                      <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-slate-850">
                        {rep.verification_status !== 'CONVERTED_TO_FIR' && rep.verification_status !== 'REJECTED' && (
                          <>
                            {rep.verification_status !== 'VERIFIED' && (
                              <button
                                onClick={() => handleReportAction(rep.report_id, 'VERIFY')}
                                disabled={isActing}
                                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-bold transition flex items-center space-x-1"
                              >
                                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                                <span>Mark Verified</span>
                              </button>
                            )}

                            <button
                              onClick={() => handleReportAction(rep.report_id, 'REQUEST_INFO')}
                              disabled={isActing}
                              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono transition flex items-center space-x-1"
                            >
                              <HelpCircle className="h-3.5 w-3.5 text-sky-400" />
                              <span>Request Info</span>
                            </button>

                            <button
                              onClick={() => {
                                setRejectModalReport(rep);
                                setRejectReason('');
                              }}
                              disabled={isActing}
                              className="px-3 py-1.5 rounded-lg bg-rose-950/50 hover:bg-rose-900/60 text-rose-300 border border-rose-500/40 text-xs font-mono transition flex items-center space-x-1"
                            >
                              <span>Reject</span>
                            </button>

                            {/* Convert to Official FIR Trigger */}
                            <button
                              onClick={() => handleReportAction(rep.report_id, 'CONVERT_TO_FIR')}
                              disabled={isActing}
                              className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white text-xs font-bold font-mono shadow-md shadow-emerald-600/30 transition flex items-center space-x-1.5"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                              <span>Convert to Official FIR & Build Graph</span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Reject Modal */}
      {rejectModalReport && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-sm font-bold text-slate-100 font-mono uppercase">
                Reject Citizen Report #{rejectModalReport.report_id}
              </h3>
              <button
                onClick={() => setRejectModalReport(null)}
                className="text-slate-400 hover:text-slate-200"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-400">
              Provide formal justification for closing this report without FIR registration.
            </p>

            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="e.g. Non-cognizable civil matter, duplicate submission, or unverified contact details..."
              rows={3}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 focus:outline-none focus:border-rose-500 font-mono"
            />

            <div className="flex justify-end space-x-2 pt-3 border-t border-slate-800">
              <button
                onClick={() => setRejectModalReport(null)}
                className="px-3.5 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-mono"
              >
                Cancel
              </button>
              <button
                onClick={() => handleReportAction(rejectModalReport.report_id, 'REJECT', rejectReason)}
                className="px-4 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold font-mono transition"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
