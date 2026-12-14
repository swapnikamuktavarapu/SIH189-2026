import React, { useState, useMemo } from 'react';
import { 
  Users, 
  Car, 
  CreditCard, 
  MapPin, 
  Building2, 
  PlusCircle, 
  Filter, 
  AlertCircle,
  Network,
  ChevronRight,
  ShieldAlert,
  Radio
} from 'lucide-react';

const ENTITY_TYPES = [
  { id: 'all', label: 'All', icon: Network, color: 'text-slate-300' },
  { id: 'person', label: 'Person', icon: Users, color: 'text-sky-400' },
  { id: 'vehicle', label: 'Vehicle', icon: Car, color: 'text-emerald-400' },
  { id: 'bankaccount', label: 'Bank', icon: CreditCard, color: 'text-amber-400' },
  { id: 'location', label: 'Location', icon: MapPin, color: 'text-rose-400' },
  { id: 'organization', label: 'Org', icon: Building2, color: 'text-violet-400' },
];

export default function EntityList({
  caseData,
  graphData,
  selectedNodeId,
  onSelectNode,
  onOpenEvidenceModal,
  searchQuery
}) {
  const [activeFilter, setActiveFilter] = useState('all');

  // Filter entities based on category and search query
  const filteredNodes = useMemo(() => {
    if (!graphData?.nodes) return [];
    return graphData.nodes.filter(n => {
      // Type match
      if (activeFilter !== 'all' && n.type.toLowerCase() !== activeFilter.toLowerCase()) {
        return false;
      }
      // Search match
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const label = (n.label || '').toLowerCase();
        const id = (n.id || '').toLowerCase();
        const alias = (n.properties?.alias || '').toLowerCase();
        const phone = (n.properties?.phone || '').toLowerCase();
        const plate = (n.properties?.plate || '').toLowerCase();
        return label.includes(q) || id.includes(q) || alias.includes(q) || phone.includes(q) || plate.includes(q);
      }
      return true;
    });
  }, [graphData?.nodes, activeFilter, searchQuery]);

  const getTypeIcon = (type) => {
    switch ((type || '').toLowerCase()) {
      case 'person': return <Users className="h-3.5 w-3.5 text-sky-400" />;
      case 'vehicle': return <Car className="h-3.5 w-3.5 text-emerald-400" />;
      case 'bankaccount': return <CreditCard className="h-3.5 w-3.5 text-amber-400" />;
      case 'location': return <MapPin className="h-3.5 w-3.5 text-rose-400" />;
      case 'organization': return <Building2 className="h-3.5 w-3.5 text-violet-400" />;
      default: return <Radio className="h-3.5 w-3.5 text-slate-400" />;
    }
  };

  return (
    <aside className="h-full flex flex-col bg-slate-900 border-r border-slate-800 select-none overflow-hidden">
      {/* 1. Case Meta Card */}
      <div className="p-3.5 border-b border-slate-800 bg-slate-950/60">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
            {caseData?.case_id || 'CASE-2026'}
          </span>
          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
            caseData?.risk_level === 'CRITICAL'
              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
              : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
          }`}>
            {caseData?.risk_level || 'ELEVATED'}
          </span>
        </div>
        <h2 className="text-xs font-extrabold text-slate-100 mt-1.5 leading-snug line-clamp-2">
          {caseData?.title || 'Criminal Network Investigation'}
        </h2>
        <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2 font-mono">
          <span>Lead: <strong className="text-slate-200">{caseData?.lead_suspect_name || 'N/A'}</strong></span>
          <span>{graphData?.node_count || 0} Nodes</span>
        </div>
      </div>

      {/* 2. Dynamic Evidence Injection Button */}
      <div className="p-3 border-b border-slate-800">
        <button
          onClick={onOpenEvidenceModal}
          className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white text-xs font-bold py-2 px-3 rounded-xl shadow-lg shadow-amber-600/25 flex items-center justify-center space-x-2 transition-all active:scale-95"
        >
          <PlusCircle className="h-4 w-4 shrink-0" />
          <span>+ Inject Dynamic Lead</span>
        </button>
      </div>

      {/* 3. Filter Pills in CSS Flex Grid */}
      <div className="px-3 py-2.5 border-b border-slate-800 flex items-center space-x-1.5 overflow-x-auto">
        {ENTITY_TYPES.map(filter => {
          const Icon = filter.icon;
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`flex items-center space-x-1 px-2 py-1 rounded-lg text-[11px] font-medium transition-all shrink-0 ${
                isActive
                  ? 'bg-slate-800 text-white font-bold shadow border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Icon className={`h-3 w-3 ${filter.color}`} />
              <span>{filter.label}</span>
            </button>
          );
        })}
      </div>

      {/* 4. Entity Directory Header in Pure DIV Grid */}
      <div className="px-3.5 py-2 bg-slate-950/40 border-b border-slate-800 text-[10px] font-mono uppercase tracking-wider text-slate-500 flex items-center justify-between">
        <span>Active Entities ({filteredNodes.length})</span>
        <span>Risk / Score</span>
      </div>

      {/* 5. Entity Directory List in Pure DIV Grid without table elements */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
        {filteredNodes.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-xs font-mono">
            No entities matching filter
          </div>
        ) : (
          filteredNodes.map(node => {
            const isSelected = selectedNodeId === node.id;
            const hasAlias = Boolean(node.properties?.alias);
            const isBridge = node.is_bridge;
            const isAnom = node.is_anomaly;

            return (
              <div
                key={node.id}
                onClick={() => onSelectNode(node.id)}
                className={`group p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? 'bg-sky-950/50 border-sky-500/80 shadow-md shadow-sky-500/10'
                    : 'bg-slate-950/40 border-slate-850 hover:bg-slate-800/60 hover:border-slate-700'
                }`}
              >
                {/* Left Col: Type Icon + Labels */}
                <div className="flex items-center space-x-2.5 min-w-0 pr-2">
                  <div className={`p-1.5 rounded-lg shrink-0 ${
                    isSelected ? 'bg-sky-500/20' : 'bg-slate-900 border border-slate-800'
                  }`}>
                    {getTypeIcon(node.type)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center space-x-1.5">
                      <span className="text-xs font-bold text-slate-200 truncate group-hover:text-white">
                        {node.label}
                      </span>
                      {hasAlias && (
                        <span className="text-[10px] text-amber-400 font-mono shrink-0">
                          "{node.properties.alias}"
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-1.5 mt-0.5">
                      <span className="text-[10px] font-mono text-slate-500">
                        {node.id}
                      </span>
                      {isBridge && (
                        <span className="text-[9px] font-mono font-bold bg-amber-500/20 text-amber-400 px-1 py-0.2 rounded border border-amber-500/30 shrink-0">
                          Bridge
                        </span>
                      )}
                      {isAnom && (
                        <span className="text-[9px] font-mono font-bold bg-rose-500/20 text-rose-400 px-1 py-0.2 rounded border border-rose-500/30 shrink-0">
                          Anomaly
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Col: Priority Risk Score Badge */}
                <div className="flex items-center space-x-1.5 shrink-0">
                  <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-md border ${
                    node.risk_score >= 70
                      ? 'bg-rose-950/50 text-rose-400 border-rose-500/30'
                      : node.risk_score >= 50
                        ? 'bg-amber-950/50 text-amber-400 border-amber-500/30'
                        : 'bg-slate-900 text-slate-400 border-slate-800'
                  }`}>
                    {node.risk_score.toFixed(0)}
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 text-slate-600 group-hover:text-slate-400 transition-colors" />
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
}
