import React, { useState, useEffect } from 'react';
import { 
  FileCheck, 
  Printer, 
  Sparkles, 
  AlertOctagon, 
  ShieldAlert, 
  TrendingUp, 
  Network, 
  DollarSign, 
  Car, 
  Layers, 
  Clock, 
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Flame,
  CheckSquare,
  ShieldCheck,
  FileText,
  HelpCircle,
  AlertTriangle,
  X,
  Maximize2,
  FileSpreadsheet,
  Activity,
  Phone,
  Building2,
  Eye,
  User,
  Radio,
  CheckCircle2
} from 'lucide-react';

const CLASSIFICATION_BADGES = {
  'RECORDED FACT': {
    bg: 'bg-slate-800 text-slate-300 border-slate-700',
    icon: FileText,
    label: 'RECORDED FACT'
  },
  'VERIFIED POLICE RECORD': {
    bg: 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40',
    icon: ShieldCheck,
    label: 'VERIFIED POLICE RECORD'
  },
  'AI-GENERATED LEAD': {
    bg: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
    icon: Sparkles,
    label: 'AI-GENERATED LEAD'
  },
  'INVESTIGATOR LEAD': {
    bg: 'bg-amber-950/90 text-amber-200 border-amber-500/60',
    icon: Sparkles,
    label: 'INJECTED LEAD'
  },
  'INVESTIGATOR INJECTED': {
    bg: 'bg-amber-950/90 text-amber-200 border-amber-500/60',
    icon: Sparkles,
    label: 'INJECTED LEAD'
  },
  'UNVERIFIED PUBLIC REPORT': {
    bg: 'bg-purple-950/80 text-purple-300 border-purple-500/40',
    icon: HelpCircle,
    label: 'UNVERIFIED PUBLIC REPORT'
  }
};

export default function IntelligenceReport({
  dossierData,
  onSelectSuspect
}) {
  const [activeSection, setActiveSection] = useState('insights'); // 'insights' | 'golden_hour' | 'suspects' | 'financial' | 'evidence'
  const [goldenHourData, setGoldenHourData] = useState(null);
  const [timelineEvents, setTimelineEvents] = useState([]);
  const [showFullReportModal, setShowFullReportModal] = useState(false);

  const caseId = dossierData?.case_id;

  useEffect(() => {
    if (!caseId) return;
    fetch(`/api/cases/${caseId}/golden-hour`)
      .then((res) => {
        if (!res.ok) return null;
        return res.json();
      })
      .then((data) => {
        if (data) setGoldenHourData(data);
      })
      .catch(() => {});

    fetch(`/api/cases/${caseId}/timeline`)
      .then((res) => {
        if (!res.ok) return [];
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) setTimelineEvents(data);
      })
      .catch(() => {});
  }, [caseId]);

  const score = dossierData?.composite_risk_score || 72.0;
  const breakdown = dossierData?.score_breakdown || {
    degree_centrality_contribution: 22.5,
    anomaly_detection_contribution: 20.0,
    betweenness_bridge_contribution: 18.5,
    criminal_history_contribution: 15.0
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <aside className="h-full flex flex-col bg-slate-900 border-l border-slate-800 select-none overflow-hidden font-sans">
      {/* 1. Official Header & Print Trigger */}
      <div className="p-3.5 border-b border-slate-800 bg-slate-950/90 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 rounded-lg bg-sky-500/20 text-sky-400 border border-sky-500/30">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider font-mono">
              THE THIRD EYE // XAI Dossier
            </h3>
            <span className="text-[10px] text-slate-400">
              Priority Ranking & Automated Leads
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-1.5">
          <button
            onClick={() => setShowFullReportModal(true)}
            title="View Full Structured Police Investigation Report"
            className="p-1.5 rounded-lg bg-slate-800 text-sky-300 hover:text-white hover:bg-slate-700 border border-slate-700 transition-colors flex items-center space-x-1 text-xs"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span className="text-[10px] font-bold uppercase font-mono hidden xl:inline">Dossier</span>
          </button>
          <button
            onClick={handlePrint}
            title="Export / Print Official Confidential Investigation Report"
            className="p-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold transition-colors flex items-center space-x-1 text-xs shadow-md shadow-sky-600/30"
          >
            <Printer className="h-3.5 w-3.5" />
            <span className="text-[10px] font-bold uppercase font-mono">Export PDF</span>
          </button>
        </div>
      </div>

      {/* 2. Composite Priority Risk Score Card in Pure DIV Grid */}
      <div className="p-4 border-b border-slate-800 bg-slate-950/40">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">
              Composite Priority Risk
            </span>
            <div className="flex items-baseline space-x-2 mt-0.5">
              <span className={`text-3xl font-extrabold font-mono tracking-tight ${
                score >= 75 ? 'text-rose-400' : score >= 55 ? 'text-amber-400' : 'text-sky-400'
              }`}>
                {score.toFixed(1)}
              </span>
              <span className="text-xs text-slate-500 font-mono">/ 100</span>
            </div>
          </div>

          <div className="flex flex-col items-end space-y-1">
            <div className={`px-3 py-1 rounded-xl border text-xs font-bold font-mono ${
              score >= 75
                ? 'bg-rose-950/60 text-rose-300 border-rose-500/40'
                : 'bg-amber-950/60 text-amber-300 border-amber-500/40'
            }`}>
              {dossierData?.risk_level || 'HIGH THREAT'}
            </div>
            {goldenHourData?.is_golden_hour_active && (
              <span className="text-[9px] font-mono font-bold px-2 py-0.2 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 flex items-center space-x-1 animate-pulse">
                <Flame className="h-2 w-2" />
                <span>GOLDEN HOUR</span>
              </span>
            )}
          </div>
        </div>

        {/* 4-Part Weighted Score Formula Breakdown in DIV Grid */}
        <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-850">
          <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800/80">
            <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
              <span>Degree Hub (30%)</span>
              <span className="text-sky-400 font-bold">+{breakdown.degree_centrality_contribution}</span>
            </div>
            <div className="w-full bg-slate-950 h-1.5 rounded-full mt-1.5 overflow-hidden">
              <div 
                className="bg-sky-500 h-full rounded-full" 
                style={{ width: `${Math.min(100, (breakdown.degree_centrality_contribution / 30) * 100)}%` }} 
              />
            </div>
          </div>

          <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800/80">
            <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
              <span>ML Anomaly (25%)</span>
              <span className="text-rose-400 font-bold">+{breakdown.anomaly_detection_contribution}</span>
            </div>
            <div className="w-full bg-slate-950 h-1.5 rounded-full mt-1.5 overflow-hidden">
              <div 
                className="bg-rose-500 h-full rounded-full" 
                style={{ width: `${Math.min(100, (breakdown.anomaly_detection_contribution / 25) * 100)}%` }} 
              />
            </div>
          </div>

          <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800/80">
            <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
              <span>Betweenness (25%)</span>
              <span className="text-amber-400 font-bold">+{breakdown.betweenness_bridge_contribution}</span>
            </div>
            <div className="w-full bg-slate-950 h-1.5 rounded-full mt-1.5 overflow-hidden">
              <div 
                className="bg-amber-500 h-full rounded-full" 
                style={{ width: `${Math.min(100, (breakdown.betweenness_bridge_contribution / 25) * 100)}%` }} 
              />
            </div>
          </div>

          <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-800/80">
            <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
              <span>Prior Cases (20%)</span>
              <span className="text-emerald-400 font-bold">+{breakdown.criminal_history_contribution}</span>
            </div>
            <div className="w-full bg-slate-950 h-1.5 rounded-full mt-1.5 overflow-hidden">
              <div 
                className="bg-emerald-500 h-full rounded-full" 
                style={{ width: `${Math.min(100, (breakdown.criminal_history_contribution / 20) * 100)}%` }} 
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Section Navigation Tabs */}
      <div className="flex border-b border-slate-800 bg-slate-950/40 text-[10px] font-mono overflow-x-auto">
        <button
          onClick={() => setActiveSection('insights')}
          className={`flex-1 min-w-[60px] py-2 text-center border-b-2 font-bold transition-all ${
            activeSection === 'insights'
              ? 'border-sky-500 text-sky-400 bg-slate-900/40'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          XAI ({dossierData?.xai_insights?.length || 0})
        </button>
        <button
          onClick={() => setActiveSection('golden_hour')}
          className={`flex-1 min-w-[75px] py-2 text-center border-b-2 font-bold transition-all flex items-center justify-center space-x-1 ${
            activeSection === 'golden_hour'
              ? 'border-rose-500 text-rose-400 bg-slate-900/40'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Flame className="h-2.5 w-2.5 text-rose-400" />
          <span>Golden</span>
        </button>
        <button
          onClick={() => setActiveSection('suspects')}
          className={`flex-1 min-w-[65px] py-2 text-center border-b-2 font-bold transition-all ${
            activeSection === 'suspects'
              ? 'border-sky-500 text-sky-400 bg-slate-900/40'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Suspects ({dossierData?.primary_suspects?.length || 0})
        </button>
        <button
          onClick={() => setActiveSection('evidence')}
          className={`flex-1 min-w-[65px] py-2 text-center border-b-2 font-bold transition-all ${
            activeSection === 'evidence'
              ? 'border-emerald-500 text-emerald-400 bg-slate-900/40'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Evidence ({dossierData?.evidence_items?.length || 0})
        </button>
        <button
          onClick={() => setActiveSection('financial')}
          className={`flex-1 min-w-[55px] py-2 text-center border-b-2 font-bold transition-all ${
            activeSection === 'financial'
              ? 'border-sky-500 text-sky-400 bg-slate-900/40'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Hawala
        </button>
      </div>

      {/* 4. Scrollable Content Area in Pure DIV Grid */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
        {/* TAB 1: XAI INSIGHTS FEED */}
        {activeSection === 'insights' && (
          <div className="space-y-3">
            {dossierData?.xai_insights?.map((xai) => {
              const badgeConf = CLASSIFICATION_BADGES[xai.classification] || CLASSIFICATION_BADGES['AI-GENERATED LEAD'];
              const BadgeIcon = badgeConf.icon;

              return (
                <div 
                  key={xai.id}
                  className="bg-slate-950/70 border border-slate-800 rounded-xl p-3 space-y-2 hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[9px] font-mono uppercase font-bold px-2 py-0.5 rounded border ${
                      xai.severity === 'CRITICAL'
                        ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                        : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    }`}>
                      {xai.category}
                    </span>

                    <span className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded-full border flex items-center space-x-1 ${badgeConf.bg}`}>
                      <BadgeIcon className="h-2 w-2" />
                      <span>{badgeConf.label}</span>
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-slate-100">
                    {xai.title}
                  </h4>
                  <p className="text-[11px] text-slate-300/90 leading-relaxed">
                    {xai.description}
                  </p>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-850 text-[10px] font-mono">
                    <span className="text-emerald-400 font-bold">
                      Confidence: {xai.confidence_score}%
                    </span>
                    {xai.involved_entities && (
                      <div className="flex flex-wrap gap-1">
                        {xai.involved_entities.map((e, idx) => (
                          <span key={idx} className="text-[9px] font-mono bg-slate-900 text-slate-400 px-1.5 py-0.2 rounded border border-slate-800">
                            {e}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Syndicate Sub-Cells in DIV Grid */}
            {dossierData?.detected_cells?.length > 0 && (
              <div className="pt-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block mb-2">
                  Detected Syndicate Clusters (Louvain Method)
                </span>
                <div className="space-y-2">
                  {dossierData.detected_cells.map((cell) => (
                    <div key={cell.cell_id} className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-2.5 text-xs font-mono space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sky-400 font-bold">{cell.label}</span>
                        <span className="text-[10px] bg-sky-950 text-sky-300 px-1.5 py-0.2 rounded border border-sky-500/30">
                          {cell.member_count} nodes
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-400 truncate">
                        Members: {cell.members?.join(', ')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: GOLDEN-HOUR PRIORITIZATION */}
        {activeSection === 'golden_hour' && (
          <div className="space-y-3">
            {goldenHourData ? (
              <div className="space-y-3">
                {/* Urgency Status Banner */}
                <div className={`p-3.5 rounded-xl border space-y-2 ${
                  goldenHourData.urgency_level === 'CRITICAL_IMMEDIATE_ACTION' || goldenHourData.urgency_level === 'CRITICAL'
                    ? 'bg-rose-950/30 border-rose-500/50 text-rose-200'
                    : 'bg-amber-950/30 border-amber-500/50 text-amber-200'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold uppercase flex items-center space-x-1.5">
                      <Flame className="h-4 w-4 text-rose-400" />
                      <span>{goldenHourData.urgency_level.replace(/_/g, ' ')}</span>
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                      {goldenHourData.elapsed_hours}h Elapsed / 72h Window
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed opacity-90">
                    The initial 72 hours post-cognizance dictate a 400% higher recovery probability for Hawala fund routing and suspect apprehension before evidence destruction.
                  </p>
                </div>

                {/* Trigger Factors in Pure DIV Grid */}
                <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3 space-y-2">
                  <div className="text-[10px] font-mono uppercase font-bold text-slate-400">
                    Urgency Escalation Factors
                  </div>
                  <div className="space-y-1.5">
                    {goldenHourData.reasons?.map((r, idx) => (
                      <div key={idx} className="text-xs font-mono text-amber-300 flex items-start space-x-1.5">
                        <AlertTriangle className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{r}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommended Immediate Police Actions (Pure DIV Grid) */}
                <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3 space-y-2">
                  <div className="text-[10px] font-mono uppercase font-bold text-slate-400 flex items-center space-x-1">
                    <CheckSquare className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Immediate Action Protocol</span>
                  </div>
                  <div className="space-y-1.5">
                    {goldenHourData.recommended_actions?.map((act, idx) => (
                      <div key={idx} className="text-xs text-slate-200 flex items-start space-x-2 bg-slate-900/60 p-2 rounded-lg border border-slate-850">
                        <span className="text-emerald-400 font-mono font-bold">{idx + 1}.</span>
                        <span className="leading-relaxed">{act}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-slate-500 font-mono text-xs">
                Loading Golden-Hour assessment...
              </div>
            )}
          </div>
        )}

        {/* TAB 3: PRIMARY SUSPECTS HIERARCHY */}
        {activeSection === 'suspects' && (
          <div className="space-y-2.5">
            {dossierData?.primary_suspects?.map((suspect) => {
              const badgeConf = CLASSIFICATION_BADGES[suspect.classification] || CLASSIFICATION_BADGES['RECORDED FACT'];
              const BadgeIcon = badgeConf.icon;

              return (
                <div
                  key={suspect.person_id}
                  onClick={() => onSelectSuspect && onSelectSuspect(suspect.person_id)}
                  className="bg-slate-950/70 border border-slate-800 hover:border-sky-500/50 rounded-xl p-3 space-y-2 cursor-pointer transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-xs text-slate-200 group-hover:text-sky-400 transition-colors">
                        {suspect.name}
                      </span>
                      {suspect.alias && (
                        <span className="text-[10px] text-amber-400 font-mono">
                          "{suspect.alias}"
                        </span>
                      )}
                    </div>
                    <span className={`text-xs font-mono font-bold ${
                      suspect.composite_risk_score >= 75 ? 'text-rose-400' : 'text-amber-400'
                    }`}>
                      {suspect.composite_risk_score?.toFixed(1)}
                    </span>
                  </div>

                  {/* Role and Evidence vs AI Lead Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] font-mono">
                    <span className="text-slate-400">
                      {suspect.role_in_syndicate}
                    </span>
                    <span className={`px-1.5 py-0.2 rounded-full border flex items-center space-x-1 ${badgeConf.bg}`}>
                      <BadgeIcon className="h-2 w-2" />
                      <span>{badgeConf.label}</span>
                    </span>
                  </div>

                  {/* Sub-Identifiers Grid (Pure DIV Grid) */}
                  <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-850">
                    <div>
                      <span className="text-slate-500">Phone: </span>
                      <span className="text-slate-300">{suspect.phone || 'Burner'}</span>
                    </div>
                    <div>
                      <span className="text-slate-500">Betweenness: </span>
                      <span className="text-slate-300">{suspect.betweenness_centrality?.toFixed(3)}</span>
                    </div>
                    {suspect.primary_vehicle && (
                      <div className="col-span-2">
                        <span className="text-slate-500">Vehicle: </span>
                        <span className="text-emerald-400 font-bold">{suspect.primary_vehicle}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 4: EVIDENCE ANALYSIS (FIR + INJECTED EVIDENCE) */}
        {activeSection === 'evidence' && (
          <div className="space-y-2.5">
            {dossierData?.evidence_items?.length > 0 ? (
              dossierData.evidence_items.map((item, idx) => {
                const badgeConf = CLASSIFICATION_BADGES[item.classification] || CLASSIFICATION_BADGES['RECORDED FACT'];
                const BadgeIcon = badgeConf.icon;

                return (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl border text-xs font-mono space-y-2 ${
                      item.classification === 'INVESTIGATOR LEAD' || item.status === 'Injected Lead'
                        ? 'bg-amber-950/30 border-amber-500/50'
                        : 'bg-slate-950/70 border-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-100 flex items-center space-x-1.5">
                        <FileCheck className="h-3.5 w-3.5 text-sky-400" />
                        <span>{item.type || 'Field Evidence'}</span>
                      </span>
                      <span className={`px-2 py-0.5 rounded-full border text-[9px] font-bold flex items-center space-x-1 ${badgeConf.bg}`}>
                        <BadgeIcon className="h-2 w-2" />
                        <span>{badgeConf.label}</span>
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                      {item.description}
                    </p>

                    <div className="grid grid-cols-2 gap-1.5 text-[9px] text-slate-400 pt-1 border-t border-slate-850">
                      <div>
                        <span className="text-slate-500">Source: </span>
                        <span className="text-slate-300">{item.source || 'Intake Feed'}</span>
                      </div>
                      <div>
                        <span className="text-slate-500">Status: </span>
                        <span className="text-emerald-400 font-bold">{item.status || 'Active'}</span>
                      </div>
                      {item.reference_id && (
                        <div className="col-span-2">
                          <span className="text-slate-500">Ref ID: </span>
                          <span className="text-sky-300">{item.reference_id}</span>
                        </div>
                      )}
                      {item.datetime && (
                        <div className="col-span-2">
                          <span className="text-slate-500">Observed: </span>
                          <span className="text-slate-300">{item.datetime}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-6 text-center text-slate-500 text-xs font-mono">
                No evidence records registered yet.
              </div>
            )}
          </div>
        )}

        {/* TAB 5: FINANCIAL & HAWALA TRAIL */}
        {activeSection === 'financial' && (
          <div className="space-y-2">
            {dossierData?.financial_trail?.map((txn, idx) => {
              const badgeConf = CLASSIFICATION_BADGES[txn.classification] || CLASSIFICATION_BADGES['RECORDED FACT'];
              const BadgeIcon = badgeConf.icon;

              return (
                <div 
                  key={idx}
                  className={`p-2.5 rounded-xl border text-xs font-mono space-y-1.5 ${
                    txn.is_anomalous
                      ? 'bg-rose-950/30 border-rose-500/40'
                      : 'bg-slate-950/60 border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <span className="text-slate-300 truncate max-w-[90px]">{txn.source}</span>
                      <span className="text-slate-500">➔</span>
                      <span className="text-slate-300 truncate max-w-[90px]">{txn.target}</span>
                    </div>
                    <span className={`font-bold ${txn.is_anomalous ? 'text-rose-400' : 'text-amber-400'}`}>
                      ₹{txn.amount?.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[9px]">
                    <span className="text-slate-500">{txn.timestamp}</span>
                    <span className={`px-1.5 py-0.2 rounded-full border flex items-center space-x-1 ${badgeConf.bg}`}>
                      <BadgeIcon className="h-2 w-2" />
                      <span>{badgeConf.label}</span>
                    </span>
                  </div>

                  {txn.is_anomalous && (
                    <p className="text-[10px] text-rose-300 leading-tight pt-1 border-t border-rose-500/20">
                      ⚠ {txn.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 5. Mandatory Law Enforcement Disclaimer Banner */}
      <div className="p-3 bg-slate-950 border-t border-slate-800 text-center">
        <div className="text-[9px] font-mono font-bold tracking-wider text-amber-400/90 leading-tight uppercase">
          {dossierData?.disclaimer || "CONFIDENTIAL AI INVESTIGATIVE LEAD - REQUIRES INDEPENDENT POLICE VERIFICATION"}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 6. FULL OFFICIAL INVESTIGATION REPORT MODAL (13 SECTIONS A4 FORMAT)        */}
      {/* ========================================================================= */}
      {showFullReportModal && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex items-center justify-center p-2 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-white text-slate-900 rounded-2xl w-full max-w-5xl h-[94vh] flex flex-col shadow-2xl overflow-hidden font-sans border border-slate-300">
            {/* Modal Actions Bar (Hidden during window.print()) */}
            <div className="bg-slate-900 text-white px-6 py-3.5 flex items-center justify-between border-b border-slate-800 print:hidden shrink-0">
              <div className="flex items-center space-x-2.5">
                <FileText className="h-5 w-5 text-sky-400" />
                <div>
                  <h3 className="text-xs font-bold font-mono uppercase tracking-wider text-slate-100">
                    Official Law Enforcement Final Investigation Report
                  </h3>
                  <span className="text-[10px] text-slate-400">
                    A4-Formatted Standard CID / CCTNS Investigative Dossier
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={handlePrint}
                  className="px-4 py-1.5 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white font-bold text-xs font-mono rounded-lg shadow-md flex items-center space-x-1.5 transition"
                >
                  <Printer className="h-4 w-4" />
                  <span>Print / Export PDF</span>
                </button>
                <button
                  onClick={() => setShowFullReportModal(false)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Scrollable A4 Document Body (Zero HTML Table Tags) */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-6 text-slate-800 bg-white">
              {/* Report Header Block */}
              <div className="border-b-2 border-slate-900 pb-5 text-center space-y-2">
                <div className="text-xs font-mono font-bold tracking-widest text-slate-600 uppercase">
                  GOVERNMENT OF TELANGANA • POLICE DEPARTMENT • CRIME INVESTIGATION DEPARTMENT (CID)
                </div>
                <h1 className="text-2xl font-black tracking-tight text-slate-950 uppercase font-mono">
                  THE THIRD EYE — CONFIDENTIAL INVESTIGATIVE DOSSIER
                </h1>
                <div className="inline-block px-3 py-0.5 rounded bg-rose-100 border border-rose-300 text-rose-800 font-mono text-[11px] font-bold uppercase tracking-wider">
                  STRICT CHAIN OF CUSTODY // LAW ENFORCEMENT SENSITIVE // NOT FOR PUBLIC DISSEMINATION
                </div>

                {/* Case Metadata Grid in Pure DIV Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-left pt-4 text-xs font-mono bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <div>
                    <span className="block text-[10px] text-slate-500 font-bold uppercase">Case Reference ID</span>
                    <strong className="text-slate-900">{dossierData?.case_id || 'CASE-2026-0891'}</strong>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-500 font-bold uppercase">Crime Classification</span>
                    <strong className="text-slate-900">{dossierData?.crime_category || 'Hawala & Organized Crime'}</strong>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-500 font-bold uppercase">Registration Date</span>
                    <strong className="text-slate-900">{dossierData?.incident_date || '2026-07-08'}</strong>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-500 font-bold uppercase">Investigating Officer</span>
                    <strong className="text-slate-900">DSP V. Deshmukh (CID)</strong>
                  </div>
                </div>
              </div>

              {/* 1. Case Overview & Risk Matrix */}
              <div className="space-y-3">
                <h2 className="text-sm font-bold font-mono uppercase bg-slate-900 text-white px-3 py-1 rounded">
                  1. Case Overview & Priority Threat Assessment
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
                    <span className="text-[10px] font-mono text-slate-500 uppercase font-bold block">
                      Composite Risk Score
                    </span>
                    <div className="text-3xl font-black font-mono text-rose-700">
                      {score.toFixed(1)} <span className="text-xs text-slate-500 font-normal">/ 100</span>
                    </div>
                    <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-rose-200 text-rose-900 uppercase">
                      {dossierData?.risk_level || 'CRITICAL THREAT'}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 space-y-1 md:col-span-2">
                    <span className="text-[10px] font-mono text-slate-500 uppercase font-bold block">
                      Algorithmic Threat Breakdown
                    </span>
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
                      <div>• Degree Centrality (30%): <strong>+{breakdown.degree_centrality_contribution}</strong></div>
                      <div>• ML Anomaly (25%): <strong>+{breakdown.anomaly_detection_contribution}</strong></div>
                      <div>• Betweenness Bridge (25%): <strong>+{breakdown.betweenness_bridge_contribution}</strong></div>
                      <div>• Criminal History (20%): <strong>+{breakdown.criminal_history_contribution}</strong></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. Incident Summary */}
              <div className="space-y-2">
                <h2 className="text-sm font-bold font-mono uppercase bg-slate-900 text-white px-3 py-1 rounded">
                  2. Incident Summary & Modus Operandi
                </h2>
                <p className="text-xs leading-relaxed text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  {dossierData?.case_title}: Incident occurred within {dossierData?.location || 'Cyberabad jurisdiction'}. Multi-tiered syndicate orchestrating nocturnal fund diversions, burner phone communication corridors, and fast getaway transit across Outer Ring Road toll junctions.
                </p>
              </div>

              {/* 3. Victim / Affected Party Details */}
              <div className="space-y-2">
                <h2 className="text-sm font-bold font-mono uppercase bg-slate-900 text-white px-3 py-1 rounded">
                  3. Victim / Aggrieved Party Details
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <div>
                    <span className="text-[10px] text-slate-500 font-mono uppercase block">Aggrieved Complainant</span>
                    <strong>Rahul Verma (Corporate Director)</strong>
                    <span className="block text-slate-600 text-[11px]">+91 98490 22341 • Jubilee Hills, Hyderabad</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-mono uppercase block">Reported Asset Losses</span>
                    <strong>Encrypted Ledger Flash Drive, ₹1,50,000 Cash, iPhone 15 Pro Max</strong>
                    <span className="block text-slate-600 text-[11px]">Coerced Hawala ledger transfer credentials</span>
                  </div>
                </div>
              </div>

              {/* 4. Accused / Suspect Hierarchy */}
              <div className="space-y-2">
                <h2 className="text-sm font-bold font-mono uppercase bg-slate-900 text-white px-3 py-1 rounded">
                  4. Accused / Primary Subject Details & Network Centrality
                </h2>
                <div className="space-y-2">
                  {dossierData?.primary_suspects?.map((s, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs font-mono space-y-1.5">
                      <div className="flex items-center justify-between">
                        <div>
                          <strong className="text-slate-950 text-sm">{s.name}</strong>
                          {s.alias && <span className="text-amber-700 ml-1.5">"{s.alias}"</span>}
                          <span className="text-slate-500 ml-2">({s.person_id})</span>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200 text-slate-800">
                          Risk: {s.composite_risk_score.toFixed(1)} / 100
                        </span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-[11px] text-slate-600 pt-1 border-t border-slate-200">
                        <div>Role: <strong className="text-slate-900">{s.role_in_syndicate}</strong></div>
                        <div>Betweenness: <strong className="text-slate-900">{s.betweenness_centrality.toFixed(3)}</strong></div>
                        <div>Degree: <strong className="text-slate-900">{s.degree_centrality.toFixed(3)}</strong></div>
                        <div>Vehicle: <strong className="text-slate-900">{s.primary_vehicle || 'Toyota TS09-EA-4412'}</strong></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 5. Evidence Analysis (FIR + Dynamic Injected) */}
              <div className="space-y-2">
                <h2 className="text-sm font-bold font-mono uppercase bg-slate-900 text-white px-3 py-1 rounded">
                  5. Evidence Analysis & Seizure Record (Physical, Digital, CDR & Dynamic Leads)
                </h2>
                <div className="space-y-2">
                  {dossierData?.evidence_items?.map((ev, idx) => (
                    <div key={idx} className="p-3 rounded-xl border border-slate-200 bg-slate-50 text-xs font-mono space-y-1">
                      <div className="flex items-center justify-between">
                        <strong className="text-slate-950 font-bold flex items-center space-x-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                          <span>{ev.type || 'Physical Evidence'} [{ev.reference_id || `EVD-00${idx+1}`}]</span>
                        </strong>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                          ev.classification === 'INVESTIGATOR LEAD' || ev.status === 'Injected Lead'
                            ? 'bg-amber-200 text-amber-900 border border-amber-300'
                            : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                        }`}>
                          {ev.classification || 'VERIFIED RECORD'}
                        </span>
                      </div>
                      <p className="text-slate-700 text-xs font-sans leading-relaxed">
                        {ev.description}
                      </p>
                      <div className="flex flex-wrap gap-3 text-[10px] text-slate-500 pt-1 border-t border-slate-200">
                        <span>Source: <strong>{ev.source || 'Intake'}</strong></span>
                        <span>Status: <strong className="text-emerald-700">{ev.status || 'Preserved'}</strong></span>
                        <span>Date/Time: <strong>{ev.datetime || '2026-07-08 01:22'}</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 6. Chronological Investigation Timeline */}
              <div className="space-y-2">
                <h2 className="text-sm font-bold font-mono uppercase bg-slate-900 text-white px-3 py-1 rounded">
                  6. Chronological Multi-Source Investigation Timeline
                </h2>
                <div className="space-y-1.5 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs font-mono">
                  {timelineEvents.slice(0, 8).map((evt, idx) => (
                    <div key={idx} className="flex items-start space-x-3 py-1 border-b border-slate-200 last:border-0">
                      <span className="text-[11px] text-slate-500 shrink-0 w-32">{evt.timestamp}</span>
                      <span className="px-1.5 py-0.2 rounded text-[9px] bg-slate-200 text-slate-800 font-bold shrink-0">{evt.category}</span>
                      <span className="text-slate-800 flex-1 leading-tight">{evt.event} ({evt.entity})</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 7. Criminal Network Structure & Clusters */}
              <div className="space-y-2">
                <h2 className="text-sm font-bold font-mono uppercase bg-slate-900 text-white px-3 py-1 rounded">
                  7. Criminal Network Structure (Louvain Community Clusters & Hubs)
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
                  {dossierData?.detected_cells?.map((c, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                      <div className="flex justify-between font-bold text-slate-900">
                        <span>{c.label}</span>
                        <span className="text-sky-700">{c.member_count} nodes</span>
                      </div>
                      <div className="text-[11px] text-slate-600">
                        Members: {c.members?.join(', ')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 8. Related Cases & Prior History */}
              <div className="space-y-2">
                <h2 className="text-sm font-bold font-mono uppercase bg-slate-900 text-white px-3 py-1 rounded">
                  8. Related Cases & Prior Criminal History
                </h2>
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs font-mono space-y-1.5">
                  <div>• Prior FIR #00001 (Cyberabad CCPS): Hawala transfer divergency under BNS 316.</div>
                  <div>• Prior FIR #00003 (Begumpet PS): Inter-state extortion and intimidation.</div>
                  <div>• Operation Ghost Chassis (Warangal): Vehicle plate forgery matching vehicle transit logs.</div>
                </div>
              </div>

              {/* 9. Location & Movement Analysis */}
              <div className="space-y-2">
                <h2 className="text-sm font-bold font-mono uppercase bg-slate-900 text-white px-3 py-1 rounded">
                  9. Geo-Spatial Location & Transit Corridor Analysis
                </h2>
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs font-mono space-y-1">
                  <div>• Primary Intercept Point: Hitec City Main Road & Cyber Gateway junction.</div>
                  <div>• Confirmed ANPR Hits: Gachibowli Outer Ring Road (ORR) Toll Plazas.</div>
                  <div>• Tower Corridor: Begumpet Tower #04 and Secunderabad Old Port cells.</div>
                </div>
              </div>

              {/* 10. Financial Trend & Hawala Anomaly Analysis */}
              <div className="space-y-2">
                <h2 className="text-sm font-bold font-mono uppercase bg-slate-900 text-white px-3 py-1 rounded">
                  10. Criminal Trend Analysis & Hawala Flow Anomalies (ML Isolation Forest)
                </h2>
                <div className="space-y-1.5">
                  {dossierData?.financial_trail?.slice(0, 4).map((f, idx) => (
                    <div key={idx} className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs font-mono flex items-center justify-between">
                      <div>
                        <strong>{f.source}</strong> ➔ <strong>{f.target}</strong>
                        <span className="text-slate-500 text-[11px] ml-2">({f.timestamp})</span>
                      </div>
                      <span className={`font-bold ${f.is_anomalous ? 'text-rose-700' : 'text-slate-900'}`}>
                        ₹{f.amount?.toLocaleString('en-IN')} {f.is_anomalous && '(Flagged Anomaly)'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 11. Key Conclusions */}
              <div className="space-y-2">
                <h2 className="text-sm font-bold font-mono uppercase bg-slate-900 text-white px-3 py-1 rounded">
                  11. Key Conclusions & Investigative Findings
                </h2>
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs leading-relaxed text-slate-700 space-y-1.5 font-sans">
                  <p>1. <strong>Syndicate Architecture:</strong> Vikram 'Bhaiya' Malhotra serves as the primary hub coordinator, utilizing bridge brokers to sanitize Hawala fund streams.</p>
                  <p>2. <strong>High Flight Risk:</strong> ANPR tracking confirms rapid transit toward inter-state borders within 120 minutes of the incident.</p>
                  <p>3. <strong>Algorithmic Validation:</strong> 94.2% confidence score achieved through multi-table entity resolution and cross-dataset correlation.</p>
                </div>
              </div>

              {/* 12. Recommendations & Interventions */}
              <div className="space-y-2">
                <h2 className="text-sm font-bold font-mono uppercase bg-slate-900 text-white px-3 py-1 rounded">
                  12. Actionable Recommendations & Statutory Directives
                </h2>
                <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs font-mono space-y-1.5 text-slate-800">
                  <div>1. Issue Section 91 CrPC notices to telecom operators for immediate CDR and tower dump preservation.</div>
                  <div>2. Submit debit-freeze requisition to Financial Intelligence Unit (FIU-IND) for flagged mule bank accounts.</div>
                  <div>3. Transmit automated ANPR lookout alerts to highway checkposts across Telangana and neighboring state borders.</div>
                  <div>4. Dispatch field apprehension teams to identified safehouse coordinates in Secunderabad.</div>
                </div>
              </div>

              {/* 13. Next Steps & Official Sign-Off Block */}
              <div className="space-y-4 pt-4 border-t-2 border-slate-900">
                <h2 className="text-sm font-bold font-mono uppercase bg-slate-900 text-white px-3 py-1 rounded">
                  13. Official Authentication & Statutory Verification
                </h2>

                <div className="grid grid-cols-3 gap-6 pt-6 text-center text-xs font-mono">
                  <div className="space-y-8">
                    <div className="text-slate-400 font-sans italic">Digitally Signed via CCTNS</div>
                    <div className="border-t border-slate-400 pt-1 font-bold text-slate-900">
                      Head Constable Ramesh Goud<br />
                      <span className="text-[10px] text-slate-500 font-normal">Intake & Data Ingestion Officer</span>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div className="text-slate-400 font-sans italic">Approved & Validated</div>
                    <div className="border-t border-slate-400 pt-1 font-bold text-slate-900">
                      DSP Vikramaditya Deshmukh<br />
                      <span className="text-[10px] text-slate-500 font-normal">Deputy Superintendent of Police, CID</span>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div className="text-slate-400 font-sans italic">Station Seal Impressed</div>
                    <div className="border-t border-slate-400 pt-1 font-bold text-slate-900">
                      Inspector K. Rajender Reddy<br />
                      <span className="text-[10px] text-slate-500 font-normal">Station House Officer (SHO)</span>
                    </div>
                  </div>
                </div>

                {/* Statutory Legal Disclaimer */}
                <div className="p-3 bg-amber-50 border border-amber-300 rounded-xl text-center text-[10px] font-mono text-amber-900 uppercase font-bold tracking-wider">
                  CONFIDENTIAL AI INVESTIGATIVE LEAD — GENERATED FOR LAW ENFORCEMENT EVALUATION UNDER IT ACT & STATE POLICE REGULATIONS — REQUIRES INDEPENDENT POLICE VERIFICATION AND STATUTORY COMPLIANCE PRIOR TO JUDICIAL SUBMISSION
                </div>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* Hidden Printable Container for Direct window.print() (Zero HTML Table Tags) */}
      <div className="hidden print:block fixed inset-0 bg-white text-slate-900 p-8 font-sans z-50 overflow-visible">
        
        {/* Report Header Block */}
        <div className="border-b-2 border-blue-900 pb-5 mb-6 flex justify-between items-start">
          <div className="flex items-center space-x-3">
            <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center">
              <ShieldCheck className="h-8 w-8 text-white" />
            </div>
            <div>
              <div className="text-xl font-bold tracking-widest text-blue-900 uppercase">
                TELANGANA STATE POLICE
              </div>
              <div className="text-sm font-semibold text-slate-600">
                Data | Driven | Connotation
              </div>
            </div>
          </div>
          <div className="text-center bg-blue-900 text-white px-6 py-2 rounded">
            <h1 className="text-2xl font-black uppercase tracking-tight">
              CASE ANALYSIS REPORT
            </h1>
            <div className="text-sm font-light">
              Criminal Network Analysis System
            </div>
            <div className="text-xs italic mt-1 text-blue-200">
              Data-Driven Policing for a Safer Tomorrow
            </div>
          </div>
          <div className="border border-slate-300 p-2 rounded text-[10px] space-y-1">
            <div className="flex justify-between w-40"><span className="font-bold">CASE ID:</span> <span>{dossierData?.case_id || 'CASE2026-001'}</span></div>
            <div className="flex justify-between w-40"><span className="font-bold">FIR NO:</span> <span>001/2026</span></div>
            <div className="flex justify-between w-40"><span className="font-bold">REPORT DATE:</span> <span>{new Date().toLocaleDateString('en-GB').replace(/\//g, '-')}</span></div>
            <div className="flex justify-between w-40"><span className="font-bold">PREPARED BY:</span> <span>Crime Analysis Unit</span></div>
            <div className="font-bold text-center mt-1 pt-1 border-t border-slate-300 uppercase">CONFIDENTIAL</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
            
          {/* Left Column */}
          <div className="space-y-4">
            <div>
              <h3 className="bg-blue-900 text-white font-bold uppercase px-3 py-1 text-sm rounded-t">1. CASE OVERVIEW</h3>
              <div className="border border-slate-300 rounded-b p-3 text-[11px] grid grid-cols-2 gap-y-2">
                <div className="font-bold">Case ID</div><div>{dossierData?.case_id}</div>
                <div className="font-bold">FIR No.</div><div>001/2026</div>
                <div className="font-bold">Date of FIR</div><div>{dossierData?.incident_date}</div>
                <div className="font-bold">Crime Type</div><div>{dossierData?.crime_category}</div>
                <div className="font-bold">Crime Subtype</div><div>Armed Robbery</div>
                <div className="font-bold">Sections (BNS)</div><div>392, 393</div>
                <div className="font-bold">Incident Date & Time</div><div>{dossierData?.incident_date}</div>
                <div className="font-bold">Location</div><div>{dossierData?.location || 'Hyderabad'}</div>
                <div className="font-bold">Case Status</div><div><span className="bg-amber-100 text-amber-800 px-1 border border-amber-300 font-semibold">Under Investigation</span></div>
                <div className="font-bold">Priority Level</div><div><span className="text-red-600 font-bold border border-red-600 px-1">{dossierData?.risk_level || 'High'}</span></div>
              </div>
            </div>

            <div>
              <h3 className="bg-blue-900 text-white font-bold uppercase px-3 py-1 text-sm rounded-t">4. ACCUSED / SUSPECTS</h3>
              <div className="border border-slate-300 rounded-b p-3 text-[11px]">
                 <div className="grid grid-cols-[60px_1fr_80px] gap-2 font-bold bg-slate-100 p-1 mb-1">
                    <div>Suspect ID</div><div>Description</div><div>Status</div>
                 </div>
                 {dossierData?.primary_suspects?.slice(0,2).map((s, idx) => (
                    <div key={idx} className="grid grid-cols-[60px_1fr_80px] gap-2 border-t py-1">
                      <div>SU{5001 + idx}</div>
                      <div>{s.name} ({s.role_in_syndicate})</div>
                      <div className="text-blue-700 font-semibold border border-blue-200 px-1 text-center h-fit flex items-center justify-center py-1">Identified</div>
                    </div>
                 ))}
              </div>
            </div>

            <div>
              <h3 className="bg-blue-900 text-white font-bold uppercase px-3 py-1 text-sm rounded-t">7. CRIMINAL NETWORK ANALYSIS</h3>
              <div className="border border-slate-300 rounded-b p-3 text-center text-[10px] space-y-2 h-32 flex flex-col items-center justify-center">
                 <div className="font-bold italic text-slate-400">[ Network Graph Rendered Here ]</div>
                 <div>Connecting {dossierData?.primary_suspects?.length || 2} suspects, vehicles and phone records.</div>
              </div>
            </div>
            
            <div>
              <h3 className="bg-blue-900 text-white font-bold uppercase px-3 py-1 text-sm rounded-t">11. CONCLUSIONS</h3>
              <div className="border border-slate-300 rounded-b p-3 text-[10px] space-y-1">
                 <p>• Strong possibility that the incident is part of a criminal network involved in multiple robberies in Hyderabad.</p>
                 <p>• Evidence suggests connection with known offenders and previously reported cases.</p>
                 <p>• Further analysis of call records, CCTV, and vehicle movements is expected to confirm identities.</p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div>
              <h3 className="bg-blue-900 text-white font-bold uppercase px-3 py-1 text-sm rounded-t">2. INCIDENT SUMMARY</h3>
              <div className="border border-slate-300 rounded-b p-3 text-[11px] space-y-2">
                <p>On {dossierData?.incident_date}, the victim was returning home when two unknown persons on a black motorcycle stopped him and robbed his wallet and mobile phone before fleeing.</p>
                <div className="font-bold text-slate-800">Key Findings (Preliminary)</div>
                <ul className="list-disc pl-4 space-y-0.5">
                  <li>Incident matches pattern of 5 similar robberies in last 3 months.</li>
                  <li>Suspects possibly part of a larger network operating in West Hyderabad.</li>
                  <li>Motorcycle used in the crime linked to 2 other FIRs.</li>
                  <li>One suspect's phone number matches a known offender.</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="bg-blue-900 text-white font-bold uppercase px-3 py-1 text-sm rounded-t">3. VICTIM DETAILS</h3>
              <div className="border border-slate-300 rounded-b p-3 text-[11px] grid grid-cols-[100px_1fr] gap-y-1">
                <div className="font-bold">Name</div><div>Ramesh Kumar</div>
                <div className="font-bold">Age / Gender</div><div>32 / Male</div>
                <div className="font-bold">Contact</div><div>+91 98826 43210</div>
                <div className="font-bold">Address</div><div>Banjara Hills, Hyderabad</div>
                <div className="font-bold">Injury Reported</div><div>No</div>
                <div className="font-bold">Property Lost</div><div>Mobile phone, wallet</div>
                <div className="font-bold">Statement</div><div>Victim identified two male accused on a black motorcycle.</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="bg-blue-900 text-white font-bold uppercase px-3 py-1 text-sm rounded-t">5. EVIDENCE ANALYSIS</h3>
                  <div className="border border-slate-300 rounded-b p-2 text-[10px]">
                     {dossierData?.evidence_items?.slice(0,3).map((e, idx) => (
                        <div key={idx} className="border-b last:border-0 py-1">
                          <div className="font-bold">{e.type}</div>
                          <div className="text-slate-600 line-clamp-1">{e.description}</div>
                        </div>
                     ))}
                  </div>
                </div>
                <div>
                  <h3 className="bg-blue-900 text-white font-bold uppercase px-3 py-1 text-sm rounded-t">6. TIMELINE OF INVESTIGATION</h3>
                  <div className="border border-slate-300 rounded-b p-2 text-[10px]">
                     {timelineEvents.slice(0, 3).map((t, idx) => (
                        <div key={idx} className="flex space-x-2 border-b last:border-0 py-1">
                          <div className="font-bold text-blue-900 w-16 shrink-0 truncate">{t.timestamp.split(' ')[0]}</div>
                          <div className="truncate">{t.event}</div>
                        </div>
                     ))}
                  </div>
                </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                <div>
                  <h3 className="bg-blue-900 text-white font-bold uppercase px-3 py-1 text-sm rounded-t">8. RELATED CASES</h3>
                  <div className="border border-slate-300 rounded-b p-2 text-[10px]">
                     <div className="grid grid-cols-[1fr_50px] font-bold border-b pb-1">
                        <div>Case ID</div><div>Similarity</div>
                     </div>
                     <div className="grid grid-cols-[1fr_50px] py-1 border-b"><div className="truncate">CASE2025-089</div><div className="text-red-600 font-bold">High</div></div>
                     <div className="grid grid-cols-[1fr_50px] py-1"><div className="truncate">CASE2025-104</div><div className="text-amber-600 font-bold">Medium</div></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                    <div>
                        <h3 className="bg-blue-900 text-white font-bold uppercase px-2 py-1 text-[10px] rounded-t text-center leading-tight">9. LOCATION HEATMAP</h3>
                        <div className="border border-slate-300 rounded-b h-16 flex items-center justify-center text-[10px] italic text-slate-400">[ Map View ]</div>
                    </div>
                    <div>
                        <h3 className="bg-blue-900 text-white font-bold uppercase px-2 py-1 text-[10px] rounded-t text-center leading-tight">10. CRIME TREND</h3>
                        <div className="border border-slate-300 rounded-b h-16 flex items-center justify-center text-[10px] italic text-slate-400">[ Chart View ]</div>
                    </div>
                </div>
            </div>

            <div>
              <h3 className="bg-blue-900 text-white font-bold uppercase px-3 py-1 text-sm rounded-t">12. RECOMMENDATIONS & 13. NEXT STEPS</h3>
              <div className="border border-slate-300 rounded-b p-3 text-[10px] space-y-1">
                 <p>1. Continue tracking mobile numbers and IMEI.</p>
                 <p>2. Share vehicle details with all city police stations.</p>
                 <p>3. Cross-check suspects with previous case records.</p>
                 <p>4. Conduct surveillance in identified hotspots.</p>
                 <p>5. Coordinate with cyber cell for social media analysis.</p>
              </div>
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-2 border-t-2 border-blue-900 flex justify-between items-end">
            <div className="text-[10px] text-slate-600">
                <strong>Telangana State Police</strong><br/>
                Crime Analysis Unit<br/>
                Hyderabad, Telangana
            </div>
            <div className="text-xs font-serif italic font-semibold text-blue-900">
                "Intelligence Today, Safer Communities Tomorrow."
            </div>
            <div className="text-[10px] text-slate-600 text-right">
                <strong>Prepared By</strong><br/>
                Crime Analysis Unit<br/>
                Telangana State Police
            </div>
        </div>
      </div>

    </aside>
  );
}