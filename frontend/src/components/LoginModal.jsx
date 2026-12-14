import React, { useState } from 'react';
import { 
  X, 
  Lock, 
  User, 
  ShieldCheck, 
  KeyRound, 
  ArrowRight,
  AlertCircle
} from 'lucide-react';

export default function LoginModal({
  isOpen,
  onClose,
  onLoginSuccess
}) {
  if (!isOpen) return null;

  const [username, setUsername] = useState('investigator_demo');
  const [password, setPassword] = useState('Investigate@ThirdEye2026');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const quickFill = (u, p) => {
    setUsername(u);
    setPassword(p);
    setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.detail || "Authentication failed. Please check credentials.");
      }

      // Store in localStorage
      localStorage.setItem('thirdeye_token', data.access_token);
      localStorage.setItem('thirdeye_user', JSON.stringify(data));
      localStorage.setItem('third_eye_token', data.access_token);
      localStorage.setItem('third_eye_user', JSON.stringify(data));

      onLoginSuccess(data);
      onClose();
    } catch (err) {
      setErrorMsg(err.message || "Unable to reach authentication server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-500/30">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100 uppercase tracking-wider font-mono">
                THE THIRD EYE // POLICE ACCESS
              </h3>
              <p className="text-[11px] text-slate-400">
                Official Law Enforcement Terminal Authentication
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-300 p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Demo Quick-Fill Accounts in Pure DIV Grid */}
        <div className="p-4 bg-slate-950/40 border-b border-slate-800/80 space-y-2">
          <div className="text-[10px] font-mono uppercase font-bold text-slate-400 tracking-wider">
            Evaluation Quick-Fill Demo Credentials
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => quickFill('admin_demo', 'Admin@ThirdEye2026')}
              className="px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-sky-500/40 text-[10px] font-mono text-slate-300 hover:text-white text-center transition-colors"
            >
              <span className="block font-bold text-indigo-400">Admin</span>
              <span>SP Sharma</span>
            </button>
            <button
              type="button"
              onClick={() => quickFill('investigator_demo', 'Investigate@ThirdEye2026')}
              className="px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-amber-500/40 text-[10px] font-mono text-slate-300 hover:text-white text-center transition-colors"
            >
              <span className="block font-bold text-amber-400">Investigator</span>
              <span>DSP Deshmukh</span>
            </button>
            <button
              type="button"
              onClick={() => quickFill('constable_demo', 'Constable@ThirdEye2026')}
              className="px-2 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-500/40 text-[10px] font-mono text-slate-300 hover:text-white text-center transition-colors"
            >
              <span className="block font-bold text-emerald-400">Constable</span>
              <span>HC Ramesh</span>
            </button>
          </div>
        </div>

        {/* Login Form in Pure DIV Grid */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-950/50 border border-rose-500/40 flex items-start space-x-2 text-rose-300 text-xs font-mono">
              <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1 font-mono">
              Employee ID / Police Username *
            </label>
            <div className="relative">
              <User className="h-4 w-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. investigator_demo"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 font-mono focus:border-sky-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1 font-mono">
              Password *
            </label>
            <div className="relative">
              <KeyRound className="h-4 w-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 font-mono focus:border-sky-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-gradient-to-r from-sky-600 to-indigo-600 text-white font-bold text-xs rounded-xl shadow-lg shadow-sky-600/30 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {loading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <span>Verify Credentials & Enter Workstation</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>

          <div className="text-[10px] text-center text-slate-500 font-mono pt-1">
            Access strictly monitored under Indian IT Act & State Police Regulations.
          </div>
        </form>
      </div>
    </div>
  );
}
