import React, { useState, useEffect } from 'react';
import { 
  Users, 
  ShieldCheck, 
  Activity, 
  FileText, 
  Database, 
  UserPlus, 
  KeyRound, 
  Lock, 
  Search, 
  Filter, 
  AlertTriangle, 
  CheckCircle2, 
  Layers, 
  RefreshCw,
  Eye
} from 'lucide-react';

export default function AdminDashboard({ token, currentUser }) {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'users' | 'roles' | 'audit' | 'datasets'

  // Data States
  const [overview, setOverview] = useState(null);
  const [usersList, setUsersList] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [datasets, setDatasets] = useState([]);
  const [loading, setLoading] = useState(false);

  // User Creation Modal / Inline
  const [showCreateUser, setShowCreateUser] = useState(false);
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newFullName, setNewFullName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState('investigator');
  const [newDept, setNewDept] = useState('');
  const [newBadge, setNewBadge] = useState('');

  // Filters
  const [auditActionFilter, setAuditActionFilter] = useState('');

  const authHeaders = {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  };

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const [overRes, usersRes, auditRes, dsRes] = await Promise.all([
        fetch('/api/admin/overview', { headers: authHeaders }),
        fetch('/api/admin/users', { headers: authHeaders }),
        fetch('/api/admin/audit-logs', { headers: authHeaders }),
        fetch('/api/admin/datasets', { headers: authHeaders })
      ]);

      if (overRes.ok) setOverview(await overRes.json());
      if (usersRes.ok) setUsersList(await usersRes.json());
      if (auditRes.ok) setAuditLogs(await auditRes.json());
      if (dsRes.ok) setDatasets(await dsRes.json());
    } catch (err) {
      console.error("Failed to load admin data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, [token]);

  const handleCreateUser = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/admin/users', {
        method: 'POST',
        headers: authHeaders,
        body: JSON.stringify({
          username: newUsername,
          password: newPassword,
          full_name: newFullName,
          email: newEmail,
          role: newRole,
          department: newDept,
          badge_number: newBadge
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail);

      setShowCreateUser(false);
      setNewUsername('');
      setNewPassword('');
      setNewFullName('');
      setNewEmail('');
      fetchAdminData();
    } catch (err) {
      alert(err.message || "Failed to create user account.");
    }
  };

  const handleToggleUserActive = async (userId, currentActive) => {
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: 'PATCH',
        headers: authHeaders,
        body: JSON.stringify({ is_active: !currentActive })
      });
      if (res.ok) fetchAdminData();
    } catch (err) {
      alert("Failed to update user status.");
    }
  };

  const handleRoleChange = async (userId, newRoleVal) => {
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: 'PATCH',
        headers: authHeaders,
        body: JSON.stringify({ role: newRoleVal })
      });
      if (res.ok) fetchAdminData();
    } catch (err) {
      alert("Failed to change user role.");
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-950 p-6 overflow-y-auto select-none">
      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/30">
              ADMINISTRATIVE HEADQUARTERS
            </span>
            <span className="text-xs text-slate-500 font-mono">SYS-ADMIN-OVERSIGHT</span>
          </div>
          <h1 className="text-xl font-extrabold text-slate-100 mt-1">
            System Administration & Security Governance
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Manage authorized police accounts, review immutable audit trails, and oversee multi-table surveillance datasets.
          </p>
        </div>

        {/* Tab Switcher in Pure DIV Grid */}
        <div className="flex flex-wrap bg-slate-900 border border-slate-800 p-1 rounded-xl shadow-inner gap-1">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'overview' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'users' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Users ({usersList.length})
          </button>
          <button
            onClick={() => setActiveTab('roles')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'roles' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            RBAC Matrix
          </button>
          <button
            onClick={() => setActiveTab('audit')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'audit' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Audit Logs
          </button>
          <button
            onClick={() => setActiveTab('datasets')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeTab === 'datasets' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            13 Datasets
          </button>
        </div>
      </div>

      {/* Main Tab Content */}
      <div className="mt-6 flex-1">
        {/* TAB 1: SYSTEM OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Metric KPI Cards in Pure DIV Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
                <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">
                  Active Personnel
                </span>
                <div className="flex items-baseline space-x-2 mt-1">
                  <span className="text-3xl font-extrabold text-slate-100 font-mono">
                    {overview?.active_users || usersList.length}
                  </span>
                  <span className="text-xs text-emerald-400 font-mono">/ {overview?.total_users || usersList.length} total</span>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
                <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">
                  CID Investigators
                </span>
                <div className="flex items-baseline space-x-2 mt-1">
                  <span className="text-3xl font-extrabold text-amber-400 font-mono">
                    {overview?.investigators || 1}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Assigned</span>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
                <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">
                  Station Constables
                </span>
                <div className="flex items-baseline space-x-2 mt-1">
                  <span className="text-3xl font-extrabold text-sky-400 font-mono">
                    {overview?.constables || 1}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">Intake Desks</span>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
                <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">
                  Quarantined Public Reports
                </span>
                <div className="flex items-baseline space-x-2 mt-1">
                  <span className="text-3xl font-extrabold text-rose-400 font-mono">
                    {overview?.pending_public_reports || 2}
                  </span>
                  <span className="text-xs text-amber-400 font-mono">Awaiting Review</span>
                </div>
              </div>
            </div>

            {/* Graph & Master Network Overview in Pure DIV Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3">
                <div className="flex items-center space-x-2 pb-3 border-b border-slate-800">
                  <Activity className="h-4 w-4 text-sky-400" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">
                    Heterogeneous Graph Capacity
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-850">
                    <span className="text-slate-500 block text-[10px] uppercase">Loaded Graph Nodes</span>
                    <span className="text-lg font-bold text-sky-400">{overview?.nodes_loaded || 439}</span>
                  </div>
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-850">
                    <span className="text-slate-500 block text-[10px] uppercase">Relational Edges</span>
                    <span className="text-lg font-bold text-amber-400">{overview?.edges_loaded || 1203}</span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400">
                  Multi-directed NetworkX graph engine maintains real-time Degree, Betweenness, PageRank, and Louvain community partitions.
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3">
                <div className="flex items-center space-x-2 pb-3 border-b border-slate-800">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 font-mono">
                    Security & Quarantine Boundary
                  </h3>
                </div>
                <div className="space-y-2 text-xs font-mono">
                  <div className="flex items-center space-x-2 text-emerald-400">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Public submissions quarantined from official database</span>
                  </div>
                  <div className="flex items-center space-x-2 text-emerald-400">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Claude AI Assistant operates strictly in read-only mode</span>
                  </div>
                  <div className="flex items-center space-x-2 text-emerald-400">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Server-side JWT token enforcement across all routes</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: USER MANAGEMENT IN PURE DIV GRID */}
        {activeTab === 'users' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-200 uppercase font-mono tracking-wider">
                Authorized Police Personnel Directory
              </h3>
              <button
                onClick={() => setShowCreateUser(!showCreateUser)}
                className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center space-x-1.5"
              >
                <UserPlus className="h-4 w-4" />
                <span>{showCreateUser ? "Cancel" : "Create Officer Account"}</span>
              </button>
            </div>

            {showCreateUser && (
              <form onSubmit={handleCreateUser} className="bg-slate-900 border border-indigo-500/40 rounded-2xl p-5 shadow-2xl space-y-4 animate-in fade-in">
                <h4 className="text-xs font-bold text-indigo-300 uppercase font-mono">
                  New Officer Registration Form
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Username (e.g. subinspector_raj)"
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    className="bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs font-mono text-slate-200"
                  />
                  <input
                    type="password"
                    required
                    placeholder="Temporary Password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs font-mono text-slate-200"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Full Official Name"
                    value={newFullName}
                    onChange={(e) => setNewFullName(e.target.value)}
                    className="bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-200"
                  />
                  <input
                    type="email"
                    required
                    placeholder="police.gov.in Email"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    className="bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs font-mono text-slate-200"
                  />
                  <select
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                    className="bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-200 font-mono"
                  >
                    <option value="investigator">Investigator (CID / Analytical)</option>
                    <option value="constable">Constable (Intake & Field)</option>
                    <option value="admin">Administrator (Full Access)</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Badge ID (e.g. CID-HYD-9912)"
                    value={newBadge}
                    onChange={(e) => setNewBadge(e.target.value)}
                    className="bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs font-mono text-slate-200"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow"
                  >
                    Save & Activate Account
                  </button>
                </div>
              </form>
            )}

            {/* Users List in Pure DIV Grid (NO <table>) */}
            <div className="space-y-2">
              <div className="grid grid-cols-12 gap-2 px-3 py-2 text-[10px] font-mono uppercase text-slate-500 border-b border-slate-800">
                <span className="col-span-3">Officer Name / Username</span>
                <span className="col-span-3">Department / Badge</span>
                <span className="col-span-2">Role</span>
                <span className="col-span-2">Status</span>
                <span className="col-span-2 text-right">Actions</span>
              </div>

              {usersList.map((user) => (
                <div 
                  key={user.user_id}
                  className="grid grid-cols-12 gap-2 p-3 bg-slate-900/70 border border-slate-800/80 rounded-xl items-center text-xs"
                >
                  <div className="col-span-3">
                    <span className="font-bold text-slate-200 block">{user.full_name}</span>
                    <span className="text-[10px] font-mono text-slate-500">{user.username} • {user.email}</span>
                  </div>

                  <div className="col-span-3 text-[11px] font-mono text-slate-300">
                    <div>{user.department || "State Police"}</div>
                    <div className="text-[10px] text-slate-500">{user.badge_number || "N/A"}</div>
                  </div>

                  <div className="col-span-2">
                    <select
                      value={user.role}
                      onChange={(e) => handleRoleChange(user.user_id, e.target.value)}
                      className="bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-[11px] font-mono text-slate-300 outline-none"
                    >
                      <option value="admin">ADMIN</option>
                      <option value="investigator">INVESTIGATOR</option>
                      <option value="constable">CONSTABLE</option>
                    </select>
                  </div>

                  <div className="col-span-2">
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                      user.is_active ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                    }`}>
                      {user.is_active ? 'ACTIVE' : 'DEACTIVATED'}
                    </span>
                  </div>

                  <div className="col-span-2 text-right">
                    <button
                      onClick={() => handleToggleUserActive(user.user_id, user.is_active)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold transition-colors ${
                        user.is_active 
                          ? 'bg-rose-950/40 text-rose-300 border border-rose-500/30 hover:bg-rose-900/50' 
                          : 'bg-emerald-950/40 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-900/50'
                      }`}
                    >
                      {user.is_active ? "Deactivate" : "Activate"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: RBAC PERMISSIONS MATRIX IN PURE DIV GRID */}
        {activeTab === 'roles' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-200 uppercase font-mono tracking-wider">
              Role-Based Access Control (RBAC) Entitlements
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-slate-900 border border-indigo-500/40 rounded-2xl p-5 space-y-3">
                <span className="text-xs font-mono font-bold text-indigo-400 uppercase bg-indigo-500/10 px-2 py-0.5 rounded">
                  ADMIN
                </span>
                <p className="text-xs text-slate-400">Full operational and governance authority.</p>
                <div className="space-y-1 text-[11px] font-mono text-slate-300">
                  <div>✓ User & Role Management</div>
                  <div>✓ Immutable Audit Logs</div>
                  <div>✓ Dataset Integrity Audits</div>
                  <div>✓ Master Graph Analytics</div>
                  <div>✓ Case Investigation Access</div>
                </div>
              </div>

              <div className="bg-slate-900 border border-amber-500/40 rounded-2xl p-5 space-y-3">
                <span className="text-xs font-mono font-bold text-amber-400 uppercase bg-amber-500/10 px-2 py-0.5 rounded">
                  INVESTIGATOR
                </span>
                <p className="text-xs text-slate-400">Crime analysis, lead discovery, and evidence handling.</p>
                <div className="space-y-1 text-[11px] font-mono text-slate-300">
                  <div>✓ NetworkX Graph Canvas</div>
                  <div>✓ Louvain Community Clusters</div>
                  <div>✓ Dynamic Evidence Injection</div>
                  <div>✓ Claude AI Assistant Queries</div>
                  <div>✓ XAI Dossier Generation</div>
                  <div>✗ No User Administration</div>
                </div>
              </div>

              <div className="bg-slate-900 border border-sky-500/40 rounded-2xl p-5 space-y-3">
                <span className="text-xs font-mono font-bold text-sky-400 uppercase bg-sky-500/10 px-2 py-0.5 rounded">
                  CONSTABLE
                </span>
                <p className="text-xs text-slate-400">Field reporting, station intake, and verification queue.</p>
                <div className="space-y-1 text-[11px] font-mono text-slate-300">
                  <div>✓ Public Report Verification</div>
                  <div>✓ Convert Reports to Official FIRs</div>
                  <div>✓ Manual FIR Intake</div>
                  <div>✓ Bulk Dataset Ingestion</div>
                  <div>✗ Restricted Graph Queries</div>
                  <div>✗ No AI Assistant Access</div>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
                <span className="text-xs font-mono font-bold text-slate-400 uppercase bg-slate-800 px-2 py-0.5 rounded">
                  PUBLIC
                </span>
                <p className="text-xs text-slate-400">Citizen reporting portal with mobile contact verification.</p>
                <div className="space-y-1 text-[11px] font-mono text-slate-300">
                  <div>✓ File Incident Report</div>
                  <div>✓ OTP Contact Verification</div>
                  <div>✓ Track Own Submission</div>
                  <div>✗ ZERO Police Graph Access</div>
                  <div>✗ ZERO Internal Intelligence</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: AUDIT LOGS IN PURE DIV GRID */}
        {activeTab === 'audit' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-200 uppercase font-mono tracking-wider">
                Immutable System Audit Trail ({auditLogs.length} Events)
              </h3>
              <button
                onClick={fetchAdminData}
                className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>

            {/* Audit Logs DIV Grid */}
            <div className="space-y-1.5 max-h-[550px] overflow-y-auto pr-1">
              <div className="grid grid-cols-12 gap-2 px-3 py-1.5 text-[10px] font-mono uppercase text-slate-500 border-b border-slate-800">
                <span className="col-span-2">Timestamp</span>
                <span className="col-span-2">Actor</span>
                <span className="col-span-2">Action</span>
                <span className="col-span-4">Details</span>
                <span className="col-span-2 text-right">Severity</span>
              </div>

              {auditLogs.map((log) => (
                <div 
                  key={log.log_id}
                  className="grid grid-cols-12 gap-2 p-2.5 bg-slate-900/60 border border-slate-850 rounded-xl text-xs font-mono items-center hover:bg-slate-900 transition-colors"
                >
                  <span className="col-span-2 text-[10px] text-slate-500">
                    {log.timestamp.slice(0, 19).replace('T', ' ')}
                  </span>
                  <span className="col-span-2 font-bold text-slate-300 truncate">
                    {log.actor_name}
                  </span>
                  <span className="col-span-2">
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-slate-800 text-sky-400 font-bold">
                      {log.action}
                    </span>
                  </span>
                  <span className="col-span-4 text-slate-400 truncate text-[11px]">
                    {log.details}
                  </span>
                  <span className="col-span-2 text-right">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      log.severity === 'WARNING' 
                        ? 'bg-amber-500/20 text-amber-300' 
                        : log.severity === 'CRITICAL'
                          ? 'bg-rose-500/20 text-rose-300'
                          : 'bg-slate-800 text-slate-400'
                    }`}>
                      {log.severity}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: 13 RELATIONAL DATASETS IN PURE DIV GRID */}
        {activeTab === 'datasets' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-200 uppercase font-mono tracking-wider">
              Relational Surveillance & Judicial Data Streams (13 Tables)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {datasets.map((ds, idx) => (
                <div 
                  key={idx}
                  className="p-3.5 bg-slate-900/80 border border-slate-800 rounded-xl flex items-center justify-between text-xs font-mono"
                >
                  <div>
                    <span className="text-slate-100 font-bold block">{ds.name}</span>
                    <span className="text-[10px] text-slate-500">{ds.source}</span>
                  </div>

                  <div className="text-right">
                    <span className="font-bold text-sky-400 block">{ds.rows} Rows</span>
                    <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded border border-emerald-500/30">
                      {ds.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
