import React, { useState } from 'react';
import { 
  X, 
  PlusCircle, 
  Link2, 
  Send, 
  PhoneCall, 
  CreditCard, 
  Car, 
  Users, 
  Eye,
  AlertCircle
} from 'lucide-react';

const RELATION_TYPES = [
  { id: 'CALLS', label: 'CALLS (Phone Call / VoIP)', icon: PhoneCall },
  { id: 'TRANSFERRED_MONEY', label: 'TRANSFERRED_MONEY (Financial Flow / Hawala)', icon: CreditCard },
  { id: 'OWNS_VEHICLE', label: 'OWNS_VEHICLE (Registered / Operational)', icon: Car },
  { id: 'ASSOCIATED_WITH', label: 'ASSOCIATED_WITH (Criminal Cell Associate)', icon: Users },
  { id: 'SIGHTED_AT', label: 'SIGHTED_AT (ANPR / CCTV Sighting)', icon: Eye },
];

export default function EvidenceModal({
  isOpen,
  onClose,
  caseId,
  graphNodes,
  onEvidenceInjected
}) {
  if (!isOpen) return null;

  const [sourceId, setSourceId] = useState(graphNodes[0]?.id || '');
  const [targetId, setTargetId] = useState(graphNodes[1]?.id || '');
  const [relationshipType, setRelationshipType] = useState('CALLS');
  const [amount, setAmount] = useState('');
  const [durationSec, setDurationSec] = useState('');
  const [timestamp, setTimestamp] = useState(new Date().toISOString().slice(0, 16));
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!sourceId || !targetId) {
      alert("Source and Target entities are required.");
      return;
    }
    if (sourceId === targetId) {
      alert("Source and Target cannot be identical.");
      return;
    }

    setSubmitting(true);
    const payload = {
      case_id: caseId,
      source_id: sourceId,
      target_id: targetId,
      relationship_type: relationshipType,
      amount: amount ? parseFloat(amount) : null,
      duration_sec: durationSec ? parseInt(durationSec, 10) : null,
      timestamp,
      notes
    };

    try {
      const res = await fetch('/api/evidence/inject', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (onEvidenceInjected) onEvidenceInjected(data);
      onClose();
    } catch (err) {
      console.error("Failed to inject evidence:", err);
      alert("Failed to inject evidence to backend.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <PlusCircle className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100">
                Inject Dynamic Field Evidence
              </h3>
              <p className="text-[11px] text-slate-400">
                Add an ad-hoc link or observation to re-run graph centrality & anomaly scores in real-time.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-300 p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Modal Form in Pure DIV Grid */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Source and Target Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">
                Source Entity *
              </label>
              <select
                value={sourceId}
                onChange={(e) => setSourceId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:border-amber-500 focus:outline-none"
              >
                {graphNodes.map(n => (
                  <option key={n.id} value={n.id}>
                    [{n.type}] {n.label} ({n.id})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">
                Target Entity *
              </label>
              <select
                value={targetId}
                onChange={(e) => setTargetId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:border-amber-500 focus:outline-none"
              >
                {graphNodes.map(n => (
                  <option key={n.id} value={n.id}>
                    [{n.type}] {n.label} ({n.id})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Relationship Type */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">
              Relationship / Action Type *
            </label>
            <select
              value={relationshipType}
              onChange={(e) => setRelationshipType(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:border-amber-500 focus:outline-none font-mono"
            >
              {RELATION_TYPES.map(rel => (
                <option key={rel.id} value={rel.id}>{rel.label}</option>
              ))}
            </select>
          </div>

          {/* Contextual Fields: Amount or Duration */}
          {relationshipType === 'TRANSFERRED_MONEY' && (
            <div>
              <label className="block text-[11px] font-bold text-amber-400 uppercase mb-1">
                Transaction Amount (INR)
              </label>
              <input
                type="number"
                placeholder="e.g. 2500000 (Spikes > 10L flag anomaly)"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 font-mono focus:border-amber-500 focus:outline-none"
              />
            </div>
          )}

          {relationshipType === 'CALLS' && (
            <div>
              <label className="block text-[11px] font-bold text-sky-400 uppercase mb-1">
                Call Duration (Seconds)
              </label>
              <input
                type="number"
                placeholder="e.g. 35 (Short calls < 45s flag burner phone)"
                value={durationSec}
                onChange={(e) => setDurationSec(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 font-mono focus:border-sky-500 focus:outline-none"
              />
            </div>
          )}

          {/* Timestamp */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">
              Observation Timestamp
            </label>
            <input
              type="datetime-local"
              value={timestamp}
              onChange={(e) => setTimestamp(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 font-mono focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* Officer Field Notes */}
          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1">
              Field Intelligence Rationale
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Confidential informant reported nocturnal cash transfer between courier and safehouse..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2 bg-gradient-to-r from-amber-600 to-amber-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-amber-600/30 hover:brightness-110 active:scale-95 transition-all flex items-center space-x-1.5 disabled:opacity-50"
            >
              {submitting ? (
                <span>Injecting...</span>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5" />
                  <span>Inject & Re-Calculate</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
