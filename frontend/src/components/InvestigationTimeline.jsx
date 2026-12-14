import React, { useState, useEffect } from 'react';
import {
  Clock,
  Car,
  DollarSign,
  PhoneCall,
  FileText,
  AlertTriangle,
  Sparkles,
  ShieldCheck,
  Filter,
  Search,
  CheckCircle2,
  HelpCircle,
  Radio,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Activity
} from 'lucide-react';

const CATEGORY_COLORS = {
  MOVEMENT: { bg: 'bg-indigo-950/70', border: 'border-indigo-500/40', text: 'text-indigo-400', icon: Car },
  FINANCIAL: { bg: 'bg-amber-950/70', border: 'border-amber-500/40', text: 'text-amber-400', icon: DollarSign },
  COMMUNICATION: { bg: 'bg-sky-950/70', border: 'border-sky-500/40', text: 'text-sky-400', icon: PhoneCall },
  CRIMINAL_RECORD: { bg: 'bg-rose-950/70', border: 'border-rose-500/40', text: 'text-rose-400', icon: AlertTriangle },
  EVIDENCE: { bg: 'bg-emerald-950/70', border: 'border-emerald-500/40', text: 'text-emerald-400', icon: ShieldCheck },
  DEFAULT: { bg: 'bg-slate-900', border: 'border-slate-800', text: 'text-slate-400', icon: Activity }
};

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
    bg: 'bg-amber-950/80 text-amber-200 border-amber-500/50',
    icon: Sparkles,
    label: 'INJECTED LEAD'
  },
  'INVESTIGATOR INJECTED': {
    bg: 'bg-amber-950/80 text-amber-200 border-amber-500/50',
    icon: Sparkles,
    label: 'INJECTED LEAD'
  },
  'UNVERIFIED PUBLIC REPORT': {
    bg: 'bg-purple-950/80 text-purple-300 border-purple-500/40',
    icon: HelpCircle,
    label: 'UNVERIFIED PUBLIC REPORT'
  }
};

export default function InvestigationTimeline({ caseId, onSelectEntity, onClose }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedClassification, setSelectedClassification] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!caseId) return;

    setLoading(true);
    setError(null);
    fetch(`/api/cases/${caseId}/timeline`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load investigation timeline.');
        return res.json();
      })
      .then((data) => {
        setEvents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Timeline error:', err);
        setError(err.message);
        setLoading(false);
      });
  }, [caseId]);

  // Categories available in current data
  const categories = ['ALL', ...new Set(events.map((e) => e.category))];

  // Filtering
  const filteredEvents = events.filter((e) => {
    if (selectedCategory !== 'ALL' && e.category !== selectedCategory) return false;
    if (selectedClassification !== 'ALL' && e.classification !== selectedClassification) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const entityMatch = e.entity?.toLowerCase().includes(q);
      const eventMatch = e.event?.toLowerCase().includes(q);
      const locMatch = e.location?.toLowerCase().includes(q);
      const srcMatch = e.source_dataset?.toLowerCase().includes(q);
      if (!entityMatch && !eventMatch && !locMatch && !srcMatch) return false;
    }
    return true;
  });

  return (
    <div className="h-full flex flex-col bg-slate-950 text-slate-100 overflow-hidden font-sans border-r border-slate-800">
      {/* Header bar */}
      <div className="p-4 border-b border-slate-800 bg-slate-900/80 backdrop-blur flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-lg bg-sky-500/20 text-sky-400 border border-sky-500/30">
            <Clock className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-sm font-bold tracking-wide uppercase font-mono text-slate-100">
                Investigation Timeline
              </h2>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300 font-mono">
                {caseId}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Cross-dataset chronological reconstruction of movements, transactions, calls, and leads
            </p>
          </div>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-100 hover:bg-slate-700 transition"
          >
            ✕
          </button>
        )}
      </div>

      {/* Filters & Search Toolbar in Pure DIV Grid */}
      <div className="p-3 bg-slate-900/50 border-b border-slate-800 space-y-2">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
          {/* Search box */}
          <div className="md:col-span-5 relative">
            <Search className="h-3.5 w-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter by suspect, vehicle, note, source..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-xs text-slate-200 pl-8 pr-3 py-1.5 rounded-lg placeholder-slate-500 focus:outline-none focus:border-sky-500 font-mono"
            />
          </div>

          {/* Category Filter */}
          <div className="md:col-span-4 flex items-center space-x-1 overflow-x-auto text-xs scrollbar-none">
            <Filter className="h-3 w-3 text-slate-500 shrink-0 ml-1" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2 py-1 rounded text-[11px] font-mono whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-sky-600 text-white font-bold'
                    : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Classification Filter */}
          <div className="md:col-span-3">
            <select
              value={selectedClassification}
              onChange={(e) => setSelectedClassification(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-[11px] text-slate-300 px-2 py-1.5 rounded-lg font-mono outline-none cursor-pointer focus:border-sky-500"
            >
              <option value="ALL">All Classifications</option>
              <option value="RECORDED FACT">Recorded Facts</option>
              <option value="VERIFIED POLICE RECORD">Verified Police Records</option>
              <option value="AI-GENERATED LEAD">AI-Generated Leads</option>
              <option value="UNVERIFIED PUBLIC REPORT">Unverified Public Reports</option>
            </select>
          </div>
        </div>

        {/* Results summary & legend */}
        <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono pt-1">
          <span>
            Showing <strong className="text-slate-200">{filteredEvents.length}</strong> chronological events
          </span>
          <div className="flex items-center space-x-2 text-[10px]">
            <span className="flex items-center space-x-1">
              <span className="h-2 w-2 rounded-full bg-slate-400" />
              <span>Fact</span>
            </span>
            <span className="flex items-center space-x-1">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>Verified Record</span>
            </span>
            <span className="flex items-center space-x-1">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span>AI Lead</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Timeline Scrollable Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {loading && (
          <div className="flex flex-col items-center justify-center h-48 space-y-3">
            <div className="h-6 w-6 border-2 border-sky-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-xs text-slate-400 font-mono">Reconstructing cross-dataset timeline...</span>
          </div>
        )}

        {error && (
          <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs font-mono">
            ⚠ {error}
          </div>
        )}

        {!loading && filteredEvents.length === 0 && (
          <div className="p-8 text-center text-slate-500 text-xs font-mono">
            No events match current filter criteria.
          </div>
        )}

        {!loading && filteredEvents.length > 0 && (
          <div className="relative pl-6 space-y-4 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
            {filteredEvents.map((evt, idx) => {
              const catConf = CATEGORY_COLORS[evt.category] || CATEGORY_COLORS.DEFAULT;
              const CatIcon = catConf.icon;
              const badgeConf = CLASSIFICATION_BADGES[evt.classification] || CLASSIFICATION_BADGES['RECORDED FACT'];
              const BadgeIcon = badgeConf.icon;

              return (
                <div key={idx} className="relative group">
                  {/* Timeline dot */}
                  <div
                    className={`absolute -left-[23px] top-3 h-3 w-3 rounded-full border-2 bg-slate-950 transition-transform group-hover:scale-125 ${
                      evt.is_anomalous
                        ? 'border-rose-500 bg-rose-500'
                        : evt.classification === 'AI-GENERATED LEAD'
                        ? 'border-amber-400'
                        : 'border-sky-500'
                    }`}
                  />

                  {/* Event Card (Pure DIV structure) */}
                  <div
                    className={`p-3.5 rounded-xl border transition-all ${
                      evt.is_anomalous
                        ? 'bg-rose-950/20 border-rose-500/40 shadow-lg shadow-rose-950/20'
                        : evt.classification === 'AI-GENERATED LEAD'
                        ? 'bg-amber-950/15 border-amber-500/30'
                        : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {/* Top Row: Timestamp, Category, Badges */}
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center space-x-2">
                        <div className={`p-1 rounded ${catConf.bg} ${catConf.text} border ${catConf.border}`}>
                          <CatIcon className="h-3.5 w-3.5" />
                        </div>
                        <span className="text-xs font-mono font-bold text-slate-200">
                          {evt.timestamp || 'Time Not Recorded'}
                        </span>
                        <span className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded font-semibold ${catConf.bg} ${catConf.text}`}>
                          {evt.category}
                        </span>
                      </div>

                      <div className="flex items-center space-x-1.5">
                        {evt.is_anomalous && (
                          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 flex items-center space-x-1">
                            <AlertTriangle className="h-2.5 w-2.5" />
                            <span>ANOMALY FLAGGED</span>
                          </span>
                        )}

                        <span
                          className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full border flex items-center space-x-1 ${badgeConf.bg}`}
                        >
                          <BadgeIcon className="h-2.5 w-2.5" />
                          <span>{badgeConf.label}</span>
                        </span>
                      </div>
                    </div>

                    {/* Main Event Description */}
                    <div className="text-xs text-slate-200 font-medium leading-relaxed mb-2">
                      {evt.event}
                    </div>

                    {/* Meta Details Grid (Entity, Location, Source Dataset) */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-slate-800/80 text-[11px] font-mono">
                      <div>
                        <span className="text-slate-500 block text-[9px] uppercase">Entity / Subject</span>
                        <button
                          onClick={() => onSelectEntity && onSelectEntity(evt.entity)}
                          className="text-sky-400 hover:underline font-semibold truncate max-w-full block text-left"
                        >
                          {evt.entity}
                        </button>
                      </div>

                      <div>
                        <span className="text-slate-500 block text-[9px] uppercase">Location / Station</span>
                        <span className="text-slate-300 truncate block">
                          {evt.location || 'N/A (Virtual / Metadata)'}
                        </span>
                      </div>

                      <div>
                        <span className="text-slate-500 block text-[9px] uppercase">Source Dataset</span>
                        <span className="text-slate-400 truncate block">
                          {evt.source_dataset || 'Master Registry'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
