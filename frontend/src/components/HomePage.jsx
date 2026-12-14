import React from 'react';
import { 
  Eye, 
  ShieldAlert, 
  Lock, 
  FileText, 
  Network, 
  Cpu, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  AlertTriangle, 
  Fingerprint,
  ShieldCheck,
  LogOut,
  Phone
} from 'lucide-react';

export default function HomePage({
  onOpenLogin,
  onOpenPublicReport,
  currentUser,
  onEnterWorkstation,
  onLogout
}) {
  return (
    <div className="h-full w-full bg-slate-950 overflow-y-auto select-none font-sans text-slate-100 flex flex-col">
      {/* 1. Top Navigation Bar */}
      <header className="h-16 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-sky-500 via-indigo-600 to-amber-500 flex items-center justify-center shadow-lg shadow-sky-500/20 border border-sky-400/30">
            <Eye className="h-6 w-6 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold tracking-wider text-base text-slate-100 font-mono">
                THE THIRD EYE
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-lg border border-rose-900/50 bg-rose-950/30 text-rose-300 font-mono text-[10px] sm:text-xs font-bold tracking-wide">
            <Phone className="h-3 w-3 text-rose-400" />
            <span>NATIONAL EMERGENCY HELPLINE: 112</span>
          </div>

          <button
            onClick={onOpenPublicReport}
            className="text-xs font-semibold text-slate-300 hover:text-white px-3 py-1.5 rounded-lg border border-slate-800 hover:border-slate-700 transition-colors"
          >
            Track Crime Report
          </button>

          {currentUser ? (
            <div className="flex items-center space-x-2">
              <button
                onClick={onEnterWorkstation}
                className="flex items-center space-x-2 px-3.5 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs rounded-xl shadow-md shadow-emerald-600/25 hover:brightness-110 active:scale-95 transition-all"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span className="font-mono">Open {currentUser.role?.toUpperCase()} Suite</span>
              </button>
              <button
                onClick={onLogout}
                title="Sign out of station"
                className="flex items-center space-x-1 text-xs text-slate-400 hover:text-rose-300 px-2.5 py-2 rounded-xl border border-slate-800 hover:border-rose-500/30 transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenLogin}
              className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-sky-600 to-indigo-600 text-white font-bold text-xs rounded-xl shadow-md shadow-sky-600/25 hover:brightness-110 active:scale-95 transition-all"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Police Personnel Login</span>
            </button>
          )}
        </div>
      </header>

      {/* 3. Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-12 text-center space-y-6">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-300 font-mono">
          <Sparkles className="h-3.5 w-3.5 text-amber-400" />
          <span>Next-Generation Law Enforcement Intelligence Workstation</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-100 max-w-3xl mx-auto leading-tight">
          Unmask Organized Crime with <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-indigo-400 to-amber-400">Algorithmic Precision</span>
        </h1>

        <p className="text-sm md:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
          THE THIRD EYE integrates 13 surveillance and judicial data streams, performs fuzzy entity resolution across Indian aliases, executes NetworkX centrality and Louvain clustering, and detects nocturnal Hawala anomalies with Scikit-Learn Isolation Forests.
        </p>

        {/* Dual Primary Action Gateways in Pure DIV Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto pt-6 text-left">
          {/* Card 1: Citizen Crime Reporting */}
          <div 
            onClick={onOpenPublicReport}
            className="group bg-slate-900/90 border border-slate-800 hover:border-sky-500/60 rounded-2xl p-6 shadow-xl cursor-pointer transition-all hover:bg-slate-900 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-full blur-2xl -mr-10 -mt-10" />
            <div className="p-3 bg-sky-500/10 border border-sky-500/20 rounded-xl w-fit text-sky-400 mb-4">
              <FileText className="h-6 w-6" />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-mono uppercase font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded">
                Citizen Portal
              </span>
              <span className="text-[10px] text-slate-500 font-mono">OTP Verified</span>
            </div>
            <h3 className="text-lg font-bold text-slate-100 mt-2 group-hover:text-sky-300 transition-colors">
              Report a Crime / Incident
            </h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Submit structured incident details, license plates, and evidence metadata with mobile OTP contact verification. Generates an official tracking reference ID.
            </p>
            <div className="mt-5 flex items-center space-x-2 text-xs font-bold text-sky-400 group-hover:translate-x-1 transition-transform">
              <span>Open Public Reporting Portal</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>

          {/* Card 2: Authorized Police Workstation */}
          <div 
            onClick={currentUser ? onEnterWorkstation : onOpenLogin}
            className="group bg-slate-900/90 border border-slate-800 hover:border-amber-500/60 rounded-2xl p-6 shadow-xl cursor-pointer transition-all hover:bg-slate-900 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl -mr-10 -mt-10" />
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl w-fit text-amber-400 mb-4">
              <Fingerprint className="h-6 w-6" />
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-mono uppercase font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                Official Police Terminal
              </span>
              <span className="text-[10px] text-slate-500 font-mono">
                {currentUser ? `Active Session: ${currentUser.username}` : "RBAC Protected"}
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-100 mt-2 group-hover:text-amber-300 transition-colors">
              {currentUser?.role === 'admin'
                ? "Resume ADMIN Workstation"
                : currentUser?.role === 'constable'
                ? "Resume CONSTABLE Workstation"
                : "Resume INVESTIGATOR Workstation"}
            </h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Secure workstation for Station Constables, CID Investigators, and State Administrators. Access NetworkX graph canvas, XAI dossiers, and verification queues.
            </p>
            <div className="mt-5 flex items-center space-x-2 text-xs font-bold text-amber-400 group-hover:translate-x-1 transition-transform">
              <span>{currentUser ? `Open ${currentUser.role?.toUpperCase()} Suite` : "Authenticate with Employee ID"}</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </div>
      </section>

      {/* 4. SIH 189 System Goals in Pure DIV Grid */}
      <section className="max-w-6xl mx-auto px-6 py-8">
        <div className="text-center pb-8">
          <h2 className="text-xs font-mono uppercase tracking-widest font-bold text-slate-500">
            System Goals & Capabilities
          </h2>
          <p className="text-lg font-extrabold text-slate-200 mt-1">
            End-to-End Criminal Intelligence and Network Analytics Architecture
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-2.5">
            <div className="flex items-center space-x-2 text-sky-400">
              <Network className="h-4 w-4" />
              <h4 className="text-xs font-bold text-slate-200 uppercase font-mono tracking-wider">
                MULTI-SOURCE CRIME INTELLIGENCE
              </h4>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Collect and process fragmented crime and intelligence data from FIRs, calls, financial transactions, surveillance, criminal records and other sources in one investigation environment.
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-2.5">
            <div className="flex items-center space-x-2 text-amber-400">
              <ShieldAlert className="h-4 w-4" />
              <h4 className="text-xs font-bold text-slate-200 uppercase font-mono tracking-wider">
                CRIMINAL NETWORK DISCOVERY
              </h4>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Connect people, phones, vehicles, locations, organizations and financial activity to uncover hidden relationships, influential individuals and criminal network structures.
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5 space-y-2.5">
            <div className="flex items-center space-x-2 text-emerald-400">
              <Cpu className="h-4 w-4" />
              <h4 className="text-xs font-bold text-slate-200 uppercase font-mono tracking-wider">
                AI-ASSISTED INVESTIGATION
              </h4>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Detect suspicious patterns and anomalies, reconstruct investigation timelines, generate explainable investigative leads and provide actionable intelligence for investigators.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Footer & Mandatory Disclaimer */}
      <footer className="mt-auto border-t border-slate-800/80 bg-slate-950 py-6 px-6 text-center space-y-2">
        <div className="text-[10px] font-mono tracking-wider text-amber-400 font-bold uppercase">
          CONFIDENTIAL AI INVESTIGATIVE PROTOTYPE — EDUCATIONAL & HACKATHON EVALUATION ONLY — REQUIRES INDEPENDENT POLICE VERIFICATION
        </div>
        <p className="text-[11px] text-slate-500">
          Smart India Hackathon (Problem Statement 189) • THE THIRD EYE Criminal Network Analysis & Lead Discovery Platform
        </p>
      </footer>
    </div>
  );
}
