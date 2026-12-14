import React, { useState } from 'react';
import { 
  Eye, 
  ArrowLeft, 
  FileText, 
  Search, 
  Phone, 
  CheckCircle2, 
  ShieldCheck, 
  AlertTriangle, 
  Car, 
  Users, 
  MapPin, 
  Calendar, 
  Send,
  Lock,
  Clock,
  ExternalLink
} from 'lucide-react';

const CRIME_CATEGORIES = [
  "Hawala & Cyber-Financial Fraud",
  "Organized Extortion & Threats",
  "Inter-State Luxury Vehicle Theft",
  "Missing Person / Abduction",
  "Cross-Border Contraband & Smuggling",
  "Burglary & Commercial Theft",
  "Physical Violence / Assault",
  "Special Syndicate Investigation"
];

export default function PublicReportPortal({ onBackToHome }) {
  const [activeTab, setActiveTab] = useState('submit'); // 'submit' | 'track'

  // Step 1: OTP Contact Verification
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [demoOtp, setDemoOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [verifying, setVerifying] = useState(false);

  // Step 2: Report Form State
  const [formData, setFormData] = useState({
    reporter_name: '',
    email: '',
    crime_category: CRIME_CATEGORIES[0],
    incident_datetime: new Date().toISOString().slice(0, 16),
    location: '',
    description: '',
    suspect_information: '',
    vehicle_information: '',
    evidence_metadata: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(null);

  // Track Existing Report State
  const [trackReportId, setTrackReportId] = useState('TRD-2026-000184');
  const [trackingLoading, setTrackingLoading] = useState(false);
  const [trackedReport, setTrackedReport] = useState(null);
  const [trackError, setTrackError] = useState('');

  // Handle Send OTP
  const handleSendOtp = async () => {
    if (!phone.trim()) {
      alert("Please enter a valid mobile number.");
      return;
    }
    setVerifying(true);
    try {
      const res = await fetch('/api/public/verify-contact/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail);
      setOtpSent(true);
      setDemoOtp(data.demo_otp);
      setEnteredOtp(data.demo_otp); // Pre-fill demo OTP for convenience
    } catch (err) {
      alert(err.message || "Failed to dispatch verification code.");
    } finally {
      setVerifying(false);
    }
  };

  // Handle Verify OTP
  const handleVerifyOtp = async () => {
    setVerifying(true);
    try {
      const res = await fetch('/api/public/verify-contact/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, otp: enteredOtp })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail);
      setIsVerified(true);
    } catch (err) {
      alert(err.message || "Invalid verification code.");
    } finally {
      setVerifying(false);
    }
  };

  // Handle Submit Report
  const handleSubmitReport = async (e) => {
    e.preventDefault();
    if (!isVerified) {
      alert("Mobile phone verification is mandatory before report submission.");
      return;
    }
    if (!formData.reporter_name.trim() || !formData.location.trim() || !formData.description.trim()) {
      alert("Please fill in all mandatory fields.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/public/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          contact_number: phone
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail);
      setSubmissionSuccess(data);
    } catch (err) {
      alert(err.message || "Error submitting public report.");
    } finally {
      setSubmitting(false);
    }
  };

  // Handle Track Report
  const handleTrackReport = async (e) => {
    e.preventDefault();
    if (!trackReportId.trim()) return;
    setTrackingLoading(true);
    setTrackError('');
    setTrackedReport(null);

    try {
      const res = await fetch(`/api/public/reports/${trackReportId.trim()}/status`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Report ID not found.");
      setTrackedReport(data);
    } catch (err) {
      setTrackError(err.message || "Could not retrieve status for this reference.");
    } finally {
      setTrackingLoading(false);
    }
  };

  return (
    <div className="h-full w-full bg-slate-950 overflow-y-auto select-none font-sans text-slate-100 flex flex-col">
      {/* Header */}
      <header className="h-16 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBackToHome}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div className="flex items-center space-x-2">
            <span className="font-extrabold tracking-wider text-base text-slate-100 font-mono">
              THE THIRD EYE
            </span>
            <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/30 font-mono">
              CITIZEN PORTAL
            </span>
          </div>
        </div>

        {/* Tab Switcher in Pure DIV Grid */}
        <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-xl shadow-inner">
          <button
            onClick={() => setActiveTab('submit')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'submit'
                ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>File a Report</span>
          </button>
          <button
            onClick={() => setActiveTab('track')}
            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'track'
                ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Search className="h-3.5 w-3.5" />
            <span>Track Status</span>
          </button>
        </div>
      </header>

      {/* Main Workspace Body */}
      <div className="max-w-4xl mx-auto w-full px-6 py-8 flex-1">
        {activeTab === 'submit' ? (
          submissionSuccess ? (
            /* SUBMISSION SUCCESS CONFIRMATION IN PURE DIV GRID */
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl text-center space-y-5 animate-in fade-in duration-200">
              <div className="h-16 w-16 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl mx-auto flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/30">
                  Incident Report Successfully Quarantined & Registered
                </span>
                <h2 className="text-2xl font-extrabold text-slate-100 mt-3">
                  Report Reference ID: <span className="font-mono text-sky-400">{submissionSuccess.report_id}</span>
                </h2>
                <p className="text-xs text-slate-400 max-w-md mx-auto mt-2 leading-relaxed">
                  Your incident has been quarantined in the station verification queue. A duty officer will review your contact and narrative prior to official FIR registration.
                </p>
              </div>

              {/* Status Guarantee Box */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 max-w-lg mx-auto text-left text-xs font-mono space-y-1.5">
                <div className="flex justify-between text-slate-400">
                  <span>Tracking Number:</span>
                  <span className="text-slate-200 font-bold">{submissionSuccess.report_id}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Verification Status:</span>
                  <span className="text-amber-400 font-bold">Pending Police Intake Review</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Assigned Urgency:</span>
                  <span className="text-sky-400 font-bold">{submissionSuccess.priority}</span>
                </div>
              </div>

              <div className="pt-3 flex justify-center space-x-3">
                <button
                  onClick={() => {
                    setSubmissionSuccess(null);
                    setIsVerified(false);
                    setOtpSent(false);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors"
                >
                  Submit Another Report
                </button>
                <button
                  onClick={() => {
                    setTrackReportId(submissionSuccess.report_id);
                    setActiveTab('track');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-lg shadow-sky-600/30 transition-colors"
                >
                  Track This Report Status
                </button>
              </div>
            </div>
          ) : (
            /* CRIME REPORTING INTAKE FORM IN PURE DIV GRID */
            <div className="space-y-6">
              {/* Step 1: Mobile OTP Verification Card */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                <div className="flex items-center space-x-2.5 pb-3 border-b border-slate-800">
                  <Phone className="h-4 w-4 text-sky-400" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">
                    Step 1: Mandatory Contact Verification (OTP)
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1 font-mono">
                      Mobile Number (Indian +91) *
                    </label>
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        disabled={isVerified}
                        placeholder="+91 98490 22341"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 font-mono focus:border-sky-500 focus:outline-none disabled:opacity-50"
                      />
                      {!isVerified && (
                        <button
                          type="button"
                          onClick={handleSendOtp}
                          disabled={verifying || !phone}
                          className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs rounded-lg transition-colors disabled:opacity-50 shrink-0"
                        >
                          {otpSent ? "Resend" : "Send OTP"}
                        </button>
                      )}
                    </div>
                  </div>

                  {otpSent && !isVerified && (
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold text-amber-400 uppercase mb-1 font-mono">
                        Enter 6-Digit Code (Demo: {demoOtp}) *
                      </label>
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          maxLength={6}
                          placeholder="123456"
                          value={enteredOtp}
                          onChange={(e) => setEnteredOtp(e.target.value)}
                          className="flex-1 bg-slate-950 border border-amber-500/50 rounded-lg px-3 py-2 text-xs text-slate-200 font-mono tracking-widest text-center focus:border-amber-500 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleVerifyOtp}
                          disabled={verifying || enteredOtp.length < 6}
                          className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-lg transition-colors disabled:opacity-50 shrink-0"
                        >
                          Verify Code
                        </button>
                      </div>
                    </div>
                  )}

                  {isVerified && (
                    <div className="flex items-center space-x-2 p-2 bg-emerald-950/40 border border-emerald-500/40 rounded-lg text-emerald-300 text-xs font-mono">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>Contact number verified for this session.</span>
                    </div>
                  )}
                </div>

                <div className="text-[10px] text-slate-500 font-mono">
                  Disclaimer: Contact verification confirms ownership/access to the phone number only. It does not certify the legal veracity of the reported incident.
                </div>
              </div>

              {/* Step 2: Incident Intake Form in Pure DIV Grid */}
              <form onSubmit={handleSubmitReport} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
                <div className="flex items-center space-x-2.5 pb-3 border-b border-slate-800">
                  <FileText className="h-4 w-4 text-sky-400" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">
                    Step 2: Incident Specifics & Subject Identifiers
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1 font-mono">
                      Your Full Name / Reporter Identity *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Siddharth Nambiar"
                      value={formData.reporter_name}
                      onChange={(e) => setFormData({ ...formData, reporter_name: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1 font-mono">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="citizen@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 font-mono focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1 font-mono">
                      Crime Classification *
                    </label>
                    <select
                      value={formData.crime_category}
                      onChange={(e) => setFormData({ ...formData, crime_category: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:border-sky-500 focus:outline-none"
                    >
                      {CRIME_CATEGORIES.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1 font-mono">
                      Approximate Date & Time *
                    </label>
                    <input
                      type="datetime-local"
                      required
                      value={formData.incident_datetime}
                      onChange={(e) => setFormData({ ...formData, incident_datetime: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 font-mono focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1 font-mono">
                      Exact Location / Landmark / City *
                    </label>
                    <div className="relative">
                      <MapPin className="h-4 w-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder="e.g. Near Begumpet Flyover, Secunderabad"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-200 focus:border-sky-500 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Narrative Description */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1 font-mono">
                    Detailed Chronology / Description of Incident *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Provide sequence of events, dialogue overheard, demeanor, and any distinguishing characteristics..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-200 focus:border-sky-500 focus:outline-none"
                  />
                </div>

                {/* Optional Leads: Suspect & Vehicle in Pure DIV Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-850">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1 font-mono">
                      Suspect Information (Names, Physical Traits)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Male called 'Munna', approx 35 yrs, dark jacket"
                      value={formData.suspect_information}
                      onChange={(e) => setFormData({ ...formData, suspect_information: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:border-sky-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase mb-1 font-mono">
                      Vehicle License Plate / Model (ANPR Lead)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. TS09UB4592, White Fortuner"
                      value={formData.vehicle_information}
                      onChange={(e) => setFormData({ ...formData, vehicle_information: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 uppercase font-mono focus:border-sky-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Submit Action */}
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <div className="text-[11px] text-slate-400 flex items-center space-x-2">
                    <ShieldCheck className="h-4 w-4 text-emerald-400" />
                    <span>Protected by Station Quarantine & Chain-of-Custody.</span>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting || !isVerified}
                    className="px-6 py-2.5 bg-gradient-to-r from-sky-600 to-indigo-600 text-white font-bold text-xs rounded-xl shadow-lg shadow-sky-600/30 hover:brightness-110 active:scale-95 transition-all flex items-center space-x-2 disabled:opacity-50"
                  >
                    {submitting ? (
                      <span>Quarantining Report...</span>
                    ) : (
                      <>
                        <span>Submit to Verification Queue</span>
                        <Send className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )
        ) : (
          /* TAB 2: CITIZEN REPORT TRACKING IN PURE DIV GRID */
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-center space-x-2.5 pb-3 border-b border-slate-800">
                <Search className="h-4 w-4 text-sky-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">
                  Track Crime Report Status
                </h3>
              </div>

              <form onSubmit={handleTrackReport} className="flex space-x-2">
                <input
                  type="text"
                  required
                  placeholder="Enter Reference (e.g. TRD-2026-000184)"
                  value={trackReportId}
                  onChange={(e) => setTrackReportId(e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 font-mono focus:border-sky-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={trackingLoading}
                  className="px-5 py-2 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs rounded-lg transition-colors shrink-0 disabled:opacity-50"
                >
                  {trackingLoading ? "Querying..." : "Search"}
                </button>
              </form>

              {trackError && (
                <div className="p-3 bg-rose-950/40 border border-rose-500/30 rounded-lg text-rose-300 text-xs font-mono">
                  {trackError}
                </div>
              )}

              {trackedReport && (
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4 animate-in fade-in duration-150">
                  <div className="flex items-center justify-between border-b border-slate-850 pb-3">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase">Tracking Number</span>
                      <h4 className="text-sm font-bold text-sky-400 font-mono">{trackedReport.report_id}</h4>
                    </div>
                    <span className="text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 px-2.5 py-1 rounded-full border border-amber-500/30">
                      {trackedReport.verification_status}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs font-mono">
                    <div className="flex justify-between text-slate-400">
                      <span>Crime Category:</span>
                      <span className="text-slate-200">{trackedReport.crime_category}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Submitted At:</span>
                      <span className="text-slate-200">{trackedReport.submitted_at}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Contact Ownership:</span>
                      <span className="text-emerald-400 font-bold">Verified via OTP</span>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-900 border border-slate-800/80 rounded-lg text-xs text-slate-300 leading-relaxed">
                    <strong className="text-slate-100 block mb-1">Status Narrative:</strong>
                    {trackedReport.message}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
