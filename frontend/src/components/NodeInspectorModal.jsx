import React, { useEffect, useState } from 'react';
import { 
  X, 
  User, 
  Car, 
  CreditCard, 
  MapPin, 
  Building2, 
  ShieldAlert, 
  Phone, 
  FileText, 
  ArrowUpRight, 
  ArrowDownLeft,
  Share2,
  AlertTriangle,
  PlusCircle
} from 'lucide-react';

export default function NodeInspectorModal({
  entityId,
  onClose,
  onOpenEvidenceModalWithSource
}) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!entityId) return;
    setLoading(true);
    fetch(`/api/entities/${entityId}`)
      .then(res => res.json())
      .then(data => {
        setProfile(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load entity profile:", err);
        setLoading(false);
      });
  }, [entityId]);

  if (!entityId) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-md bg-slate-900/98 backdrop-blur-xl border-l border-slate-800 shadow-2xl z-40 flex flex-col animate-in slide-in-from-right duration-200 select-none">
      {/* Drawer Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-500/30">
            <Share2 className="h-4 w-4" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
              Deep Entity Inspector
            </span>
            <h3 className="text-sm font-extrabold text-slate-100 truncate max-w-[240px]">
              {profile?.label || entityId}
            </h3>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Drawer Body in Pure DIV Grid */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {loading ? (
          <div className="py-16 text-center font-mono text-xs text-slate-500">
            Querying heterogeneous graph indices...
          </div>
        ) : profile ? (
          <>
            {/* Quick Metrics DIV Grid */}
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-slate-950/70 border border-slate-800 p-2.5 rounded-xl text-center">
                <span className="block text-[10px] font-mono text-slate-500 uppercase">Risk Score</span>
                <span className={`text-base font-extrabold font-mono ${
                  profile.risk_score >= 70 ? 'text-rose-400' : profile.risk_score >= 50 ? 'text-amber-400' : 'text-sky-400'
                }`}>
                  {profile.risk_score?.toFixed(1)}
                </span>
              </div>
              <div className="bg-slate-950/70 border border-slate-800 p-2.5 rounded-xl text-center">
                <span className="block text-[10px] font-mono text-slate-500 uppercase">Betweenness</span>
                <span className="text-base font-bold font-mono text-amber-400">
                  {profile.betweenness?.toFixed(3)}
                </span>
              </div>
              <div className="bg-slate-950/70 border border-slate-800 p-2.5 rounded-xl text-center">
                <span className="block text-[10px] font-mono text-slate-500 uppercase">Degree</span>
                <span className="text-base font-bold font-mono text-sky-400">
                  {profile.degree?.toFixed(3)}
                </span>
              </div>
            </div>

            {/* Special Badges */}
            <div className="flex flex-wrap gap-1.5">
              {profile.is_bridge && (
                <span className="text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full border border-amber-500/40">
                  ★ Key Hawala / Cross-Syndicate Bridge Node
                </span>
              )}
              {profile.is_anomaly && (
                <span className="text-[10px] font-mono font-bold bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded-full border border-rose-500/40">
                  ⚠ Flagged ML Outlier
                </span>
              )}
              <span className="text-[10px] font-mono bg-violet-500/20 text-violet-300 px-2 py-0.5 rounded-full border border-violet-500/30">
                Louvain Cell #{profile.community + 1}
              </span>
            </div>

            {/* Entity Attributes in Pure DIV Grid */}
            <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3.5 space-y-2 text-xs">
              <div className="flex justify-between border-b border-slate-850 pb-1.5">
                <span className="text-slate-400">Entity Identifier:</span>
                <span className="font-mono text-slate-200 font-bold">{profile.entity_id}</span>
              </div>
              <div className="flex justify-between border-b border-slate-850 pb-1.5">
                <span className="text-slate-400">Classification:</span>
                <span className="font-mono text-sky-400 font-bold">{profile.type}</span>
              </div>
              {profile.properties?.alias && (
                <div className="flex justify-between border-b border-slate-850 pb-1.5">
                  <span className="text-slate-400">Street Alias:</span>
                  <span className="font-mono text-amber-400 font-bold">"{profile.properties.alias}"</span>
                </div>
              )}
              {profile.properties?.phone && (
                <div className="flex justify-between border-b border-slate-850 pb-1.5">
                  <span className="text-slate-400">Standardized Contact:</span>
                  <span className="font-mono text-slate-200">{profile.properties.phone}</span>
                </div>
              )}
              {profile.properties?.national_id && (
                <div className="flex justify-between border-b border-slate-850 pb-1.5">
                  <span className="text-slate-400">National ID / Aadhaar:</span>
                  <span className="font-mono text-slate-200">{profile.properties.national_id}</span>
                </div>
              )}
              {profile.properties?.city && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Jurisdiction:</span>
                  <span className="text-slate-200">{profile.properties.city}</span>
                </div>
              )}
            </div>

            {/* 1st-Degree Graph Connections in Pure DIV Grid */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-slate-400">
                <span>1st-Degree Neighborhood ({profile.connections_count})</span>
                <span>Type / Rel</span>
              </div>

              <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
                {profile.connections?.map((conn, idx) => (
                  <div 
                    key={idx}
                    className="p-2 bg-slate-950/60 border border-slate-850 rounded-lg flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center space-x-2 min-w-0 pr-2">
                      {conn.direction === 'OUTGOING' ? (
                        <ArrowUpRight className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                      ) : (
                        <ArrowDownLeft className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <span className="text-slate-200 font-bold truncate block">
                          {conn.target_label}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">
                          {conn.target_id} ({conn.target_type})
                        </span>
                      </div>
                    </div>

                    <div className="text-right shrink-0 font-mono text-[10px]">
                      <span className={`px-1.5 py-0.2 rounded font-bold ${
                        conn.is_anomalous 
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          : 'bg-slate-800 text-slate-300'
                      }`}>
                        {conn.relationship}
                      </span>
                      {conn.properties?.amount_inr && (
                        <div className="text-amber-400 font-bold mt-0.5">
                          ₹{conn.properties.amount_inr.toLocaleString('en-IN')}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Action Button */}
            <div className="pt-2">
              <button
                onClick={() => onOpenEvidenceModalWithSource(profile.entity_id)}
                className="w-full bg-slate-800 hover:bg-slate-700 text-amber-400 hover:text-amber-300 text-xs font-bold py-2.5 px-3 rounded-xl border border-slate-700 flex items-center justify-center space-x-2 transition-colors"
              >
                <PlusCircle className="h-4 w-4" />
                <span>+ Inject Evidence Linked To This Entity</span>
              </button>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
