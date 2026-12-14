import React, { useState } from 'react';
import {
  Sparkles,
  Send,
  ShieldAlert,
  AlertTriangle,
  FileText,
  GitCommit,
  CheckSquare,
  Database,
  ArrowRight,
  Info,
  Clock,
  ShieldCheck,
  ChevronRight,
  Bot
} from 'lucide-react';

const QUICK_PROMPTS = [
  "Find shortest path and hawala routing between suspects",
  "Analyze nocturnal calls and burner phone patterns",
  "Check Golden-Hour urgency and recommended actions",
  "Identify high-betweenness bridge brokers in syndicate",
  "Search financial spikes above 3-sigma threshold"
];

export default function AIAssistantDrawer({ isOpen, onClose, activeCaseId, token }) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);

  if (!isOpen) return null;

  const handleSendQuery = async (queryText) => {
    const textToSend = queryText || query;
    if (!textToSend.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const headers = { 'Content-Type': 'application/json' };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const res = await fetch('/api/ai/investigate', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          case_id: activeCaseId || 'CASE-2026-0891',
          query: textToSend
        })
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.detail || 'AI Assistant service unavailable.');
      }

      const data = await res.json();
      setResponse(data);
    } catch (err) {
      console.error('AI query error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-[500px] lg:w-[580px] bg-slate-950 border-l border-slate-800 shadow-2xl z-50 flex flex-col font-sans animate-in slide-in-from-right duration-200">
      {/* Drawer Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-900/90 backdrop-blur flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-500/20 border border-amber-400/40">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-sm font-extrabold text-slate-100 uppercase tracking-wider font-mono">
                AI Investigation Assistant
              </h2>
              <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                READ-ONLY
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              Controlled Graph Analytics & Algorithmic Lead Discovery
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-100 hover:bg-slate-700 transition"
        >
          ✕
        </button>
      </div>

      {/* Quick Investigative Prompt Chips */}
      <div className="p-3 bg-slate-900/50 border-b border-slate-800">
        <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-2 font-bold">
          Quick Lead Discovery Tools
        </div>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_PROMPTS.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => {
                setQuery(prompt);
                handleSendQuery(prompt);
              }}
              disabled={loading}
              className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-850 hover:bg-slate-800 border border-slate-750 text-slate-300 hover:text-amber-300 transition text-left flex items-center space-x-1"
            >
              <Sparkles className="h-3 w-3 text-amber-400 shrink-0" />
              <span>{prompt}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Chat / Synthesis Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {!response && !loading && !error && (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
            <div className="h-12 w-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-amber-400">
              <Bot className="h-6 w-6" />
            </div>
            <div className="max-w-xs space-y-1">
              <h3 className="text-xs font-bold font-mono text-slate-200 uppercase">
                Law Enforcement AI Engine Ready
              </h3>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Execute queries across multi-hop suspect connections, Isolation Forest anomalies, nocturnal Hawala transactions, and CDR metadata.
              </p>
            </div>
            <div className="text-[10px] font-mono text-slate-500 bg-slate-900/80 px-3 py-1 rounded border border-slate-800">
              Active Scope: {activeCaseId || 'CASE-2026-0891'}
            </div>
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center p-12 space-y-3">
            <div className="h-7 w-7 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
            <div className="text-xs font-mono text-slate-300">
              Executing graph queries & isolating anomalies...
            </div>
            <span className="text-[10px] font-mono text-slate-500">
              Reading 13 datasets via secure read-only tool callers
            </span>
          </div>
        )}

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs font-mono">
            <div className="font-bold flex items-center space-x-1 mb-1">
              <AlertTriangle className="h-4 w-4 text-rose-400" />
              <span>Query Execution Failed</span>
            </div>
            {error}
          </div>
        )}

        {response && !loading && (
          <div className="space-y-4 animate-in fade-in duration-200">
            {/* 1. AI Executive Summary Card */}
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center space-x-1">
                  <Sparkles className="h-3 w-3" />
                  <span>Synthesized Intelligence Summary</span>
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  Confidence: {response.confidence || '94.2%'}
                </span>
              </div>
              <p className="text-xs text-slate-200 font-medium leading-relaxed">
                {response.summary}
              </p>
            </div>

            {/* 2. Recorded Facts (Pure DIV Grid) */}
            {response.recorded_facts?.length > 0 && (
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2.5">
                <div className="flex items-center space-x-2">
                  <FileText className="h-3.5 w-3.5 text-sky-400" />
                  <span className="text-[11px] font-mono uppercase font-bold text-slate-300">
                    Recorded Police Facts ({response.recorded_facts.length})
                  </span>
                </div>
                <div className="space-y-1.5">
                  {response.recorded_facts.map((fact, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-slate-950 border border-slate-800/80 text-xs flex items-start justify-between gap-2"
                    >
                      <span className="text-slate-300">{fact}</span>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-850 text-slate-400 border border-slate-750 shrink-0">
                        RECORDED FACT
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. Discovered Syndicate Connections */}
            {response.connections?.length > 0 && (
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2.5">
                <div className="flex items-center space-x-2">
                  <GitCommit className="h-3.5 w-3.5 text-indigo-400" />
                  <span className="text-[11px] font-mono uppercase font-bold text-slate-300">
                    Discovered Syndicate Connections ({response.connections.length})
                  </span>
                </div>
                <div className="space-y-1.5">
                  {response.connections.map((conn, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-slate-950 border border-slate-800/80 text-xs font-mono flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-1.5 truncate">
                        <span className="text-sky-400 font-bold">{conn.source}</span>
                        <span className="text-slate-500">➔</span>
                        <span className="text-emerald-400 font-bold">{conn.target}</span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-500/30 shrink-0">
                        {conn.type || conn.relationship || 'LINKED'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. AI-Generated Leads */}
            {response.ai_leads?.length > 0 && (
              <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/30 space-y-2.5">
                <div className="flex items-center space-x-2">
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                  <span className="text-[11px] font-mono uppercase font-bold text-amber-300">
                    AI-Generated Investigative Leads ({response.ai_leads.length})
                  </span>
                </div>
                <div className="space-y-1.5">
                  {response.ai_leads.map((lead, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-slate-950 border border-amber-500/30 text-xs flex items-start justify-between gap-2"
                    >
                      <span className="text-amber-100">{lead}</span>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-500/40 shrink-0">
                        AI LEAD
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. Recommended Officer Actions */}
            {response.recommended_actions?.length > 0 && (
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2.5">
                <div className="flex items-center space-x-2">
                  <CheckSquare className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-[11px] font-mono uppercase font-bold text-slate-300">
                    Recommended Police Next Actions
                  </span>
                </div>
                <div className="space-y-1.5">
                  {response.recommended_actions.map((act, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-slate-950 border border-slate-800/80 text-xs flex items-start space-x-2 text-slate-200"
                    >
                      <span className="text-emerald-400 font-mono font-bold">{idx + 1}.</span>
                      <span className="leading-relaxed">{act}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. Data Sources Consulted */}
            {response.data_sources?.length > 0 && (
              <div className="text-[10px] font-mono text-slate-400 flex items-center space-x-1.5 bg-slate-900/50 p-2 rounded-lg border border-slate-800">
                <Database className="h-3 w-3 text-slate-500 shrink-0" />
                <span>Datasets Consulted: {response.data_sources.join(', ')}</span>
              </div>
            )}

            {/* 7. Mandatory Legal Disclaimer */}
            <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/50 text-center">
              <div className="text-[10px] font-mono font-bold text-amber-300 uppercase tracking-wider leading-tight">
                {response.disclaimer || "CONFIDENTIAL AI INVESTIGATIVE LEAD - REQUIRES INDEPENDENT POLICE VERIFICATION"}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Query Input Footer */}
      <div className="p-3.5 border-t border-slate-800 bg-slate-900/90 backdrop-blur">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendQuery();
          }}
          className="flex items-center space-x-2"
        >
          <input
            type="text"
            placeholder="Ask investigation question (e.g. identify bridge brokers or hawala routes)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            disabled={loading}
            className="flex-1 bg-slate-950 border border-slate-800 text-xs text-slate-200 px-3 py-2 rounded-xl placeholder-slate-500 focus:outline-none focus:border-amber-500 font-mono transition"
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="p-2 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-bold disabled:opacity-40 disabled:cursor-not-allowed shadow-md shadow-amber-600/30 transition flex items-center justify-center"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
