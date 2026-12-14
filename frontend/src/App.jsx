import React, { useState, useEffect, useCallback } from 'react';
import TopNav from './components/TopNav.jsx';
import HomePage from './components/HomePage.jsx';
import PublicReportPortal from './components/PublicReportPortal.jsx';
import AdminDashboard from './components/AdminDashboard.jsx';
import LoginModal from './components/LoginModal.jsx';
import ConstableIntake from './components/ConstableIntake.jsx';
import EntityList from './components/EntityList.jsx';
import GraphCanvas from './components/GraphCanvas.jsx';
import IntelligenceReport from './components/IntelligenceReport.jsx';
import InvestigationTimeline from './components/InvestigationTimeline.jsx';
import AIAssistantDrawer from './components/AIAssistantDrawer.jsx';
import EvidenceModal from './components/EvidenceModal.jsx';
import NodeInspectorModal from './components/NodeInspectorModal.jsx';
import { AlertCircle, CheckCircle, Info, Network, Clock, ShieldAlert } from 'lucide-react';

function normalizePath(rawPath) {
  if (!rawPath) return '/';
  const clean = rawPath.toLowerCase().trim();
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1);
  }
  return clean;
}

function isTokenValid(tokenStr) {
  if (!tokenStr || typeof tokenStr !== 'string') return false;
  try {
    const parts = tokenStr.split('.');
    if (parts.length !== 3) return false;
    let base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) base64 += '=';
    const payload = JSON.parse(atob(base64));
    if (payload.exp && payload.exp * 1000 < Date.now()) {
      return false; // Expired
    }
    return true;
  } catch {
    return false;
  }
}

export default function App() {
  // Authentication & Navigation State
  const [token, setToken] = useState(() => {
    const saved = localStorage.getItem('thirdeye_token') || localStorage.getItem('third_eye_token');
    return isTokenValid(saved) ? saved : null;
  });
  const [user, setUser] = useState(() => {
    const savedToken = localStorage.getItem('thirdeye_token') || localStorage.getItem('third_eye_token');
    if (!isTokenValid(savedToken)) {
      localStorage.removeItem('thirdeye_token');
      localStorage.removeItem('thirdeye_user');
      localStorage.removeItem('third_eye_token');
      localStorage.removeItem('third_eye_user');
      return null;
    }
    const saved = localStorage.getItem('thirdeye_user') || localStorage.getItem('third_eye_user');
    try {
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [currentPath, setCurrentPath] = useState(() => {
    return normalizePath(window.location.pathname);
  });

  const [role, setRole] = useState(() => {
    const savedToken = localStorage.getItem('thirdeye_token') || localStorage.getItem('third_eye_token');
    const savedUser = localStorage.getItem('thirdeye_user') || localStorage.getItem('third_eye_user');
    if (isTokenValid(savedToken) && savedUser) {
      try {
        return JSON.parse(savedUser).role || 'investigator';
      } catch {
        return 'investigator';
      }
    }
    return 'investigator';
  });

  // Active Case & Graph State
  const [cases, setCases] = useState([]);
  const [activeCaseId, setActiveCaseId] = useState('');
  const [activeCaseData, setActiveCaseData] = useState(null);
  const [graphData, setGraphData] = useState({ nodes: [], edges: [], node_count: 0, edge_count: 0, bridge_count: 0, anomaly_count: 0 });
  const [dossierData, setDossierData] = useState(null);
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [systemStatus, setSystemStatus] = useState(null);

  // Workstation View Modes
  const [centerTab, setCenterTab] = useState('graph'); // 'graph' | 'timeline'
  const [isAIDrawerOpen, setIsAIDrawerOpen] = useState(false);

  // Modals
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(() => {
    const path = normalizePath(window.location.pathname);
    const savedToken = localStorage.getItem('thirdeye_token') || localStorage.getItem('third_eye_token');
    const isProtected = ['/investigator', '/constable', '/admin'].includes(path);
    if (isProtected && !isTokenValid(savedToken)) {
      return true;
    }
    return path === '/login';
  });
  const [isEvidenceModalOpen, setIsEvidenceModalOpen] = useState(false);
  const [inspectorNodeId, setInspectorNodeId] = useState(null);

  // Toast Notification
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Browser Navigation Helper (HTML5 History API)
  const navigate = useCallback((path, replace = false) => {
    const target = normalizePath(path);
    if (replace) {
      window.history.replaceState({}, '', target);
    } else {
      window.history.pushState({}, '', target);
    }
    setCurrentPath(target);
  }, []);

  // Listen to browser Back / Forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Route Guard & Strict RBAC Protection Effect
  useEffect(() => {
    const isProtected = ['/investigator', '/constable', '/admin'].includes(currentPath);
    const hasValidAuth = token && user && isTokenValid(token);

    if (isProtected && !hasValidAuth) {
      showToast("Authentication required: Please log in with police credentials.", "warning");
      setIsLoginModalOpen(true);
      navigate('/', true);
    } else if (currentPath === '/admin' && hasValidAuth && user.role !== 'admin') {
      showToast(`Access Denied: Administrator role required. You are logged in as ${user.role.toUpperCase()}.`, "warning");
      navigate('/investigator', true);
    } else if (currentPath === '/login') {
      setIsLoginModalOpen(true);
    }
  }, [currentPath, token, user, navigate]);

  // Verify token validity with backend on mount or token change
  useEffect(() => {
    if (token) {
      fetch('/api/auth/me', {
        headers: { 'Authorization': `Bearer ${token}` }
      }).then(res => {
        if (!res.ok) {
          handleLogout();
        }
      }).catch(() => {});
    }
  }, [token]);

  // 1. Fetch System Health & Cases List
  const fetchInitialData = useCallback(async () => {
    try {
      const [healthRes, casesRes] = await Promise.all([
        fetch('/api/health'),
        fetch('/api/cases')
      ]);
      const health = await healthRes.json();
      const casesList = await casesRes.json();

      setSystemStatus(health);
      setCases(casesList);

      if (casesList.length > 0 && !activeCaseId) {
        setActiveCaseId(casesList[0].case_id);
      }
    } catch (err) {
      console.error("Failed to load cases/health:", err);
    }
  }, [activeCaseId]);

  useEffect(() => {
    fetchInitialData();
  }, [fetchInitialData]);

  // 2. Fetch Active Case Subgraph and Dossier
  const fetchCaseDetails = useCallback(async (caseId) => {
    if (!caseId) return;
    try {
      const [graphRes, dossierRes] = await Promise.all([
        fetch(`/api/cases/${caseId}/graph`),
        fetch(`/api/cases/${caseId}/dossier`)
      ]);
      const graph = await graphRes.json();
      const dossier = await dossierRes.json();

      setGraphData(graph);
      setDossierData(dossier);

      const meta = cases.find(c => c.case_id === caseId);
      setActiveCaseData(meta || null);
    } catch (err) {
      console.error(`Failed to fetch details for case ${caseId}:`, err);
    }
  }, [cases]);

  useEffect(() => {
    if (activeCaseId) {
      fetchCaseDetails(activeCaseId);
      setSelectedNodeId(null);
      setInspectorNodeId(null);
    }
  }, [activeCaseId, fetchCaseDetails]);

  // 3. Node Selection Handlers
  const handleSelectNode = (nodeId) => {
    setSelectedNodeId(nodeId);
    setInspectorNodeId(nodeId);
  };

  const handleClearSelection = () => {
    setSelectedNodeId(null);
  };

  // 4. Evidence Injected Event
  const handleEvidenceInjected = (result) => {
    showToast("Dynamic field lead injected successfully. Graph metrics recalculated!", "success");
    fetchCaseDetails(activeCaseId);
    fetchInitialData();
  };

  // 5. Manual FIR Registered Event (Constable)
  const handleFIRAdded = (result) => {
    showToast(`Manual FIR #${result.case_id} recorded! Graph updated.`, "success");
    fetchInitialData().then(() => {
      setActiveCaseId(result.case_id);
    });
  };

  // 6. Bulk Dataset Ingested Event (Constable)
  const handleDatasetIngested = (result) => {
    showToast(`Ingested ${result.normalized_rows} rows from ${result.filename}!`, "success");
    fetchCaseDetails(activeCaseId);
    fetchInitialData();
  };

  // 7. Authentication Handlers
  const handleLoginSuccess = (loginData) => {
    setToken(loginData.access_token);
    setUser(loginData);
    setRole(loginData.role);

    localStorage.setItem('thirdeye_token', loginData.access_token);
    localStorage.setItem('thirdeye_user', JSON.stringify(loginData));
    localStorage.setItem('third_eye_token', loginData.access_token);
    localStorage.setItem('third_eye_user', JSON.stringify(loginData));

    setIsLoginModalOpen(false);
    if (loginData.role === 'admin') {
      navigate('/admin');
    } else if (loginData.role === 'constable') {
      navigate('/constable');
    } else {
      navigate('/investigator');
    }
    showToast(`Authenticated as ${loginData.full_name} (${loginData.role.toUpperCase()})`, "success");
  };

  const handleLogout = async () => {
    try {
      if (token) {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` }
        });
      }
    } catch {}

    localStorage.removeItem('thirdeye_token');
    localStorage.removeItem('thirdeye_user');
    localStorage.removeItem('third_eye_token');
    localStorage.removeItem('third_eye_user');
    setToken(null);
    setUser(null);
    navigate('/');
    showToast("Logged out of THE THIRD EYE workstation.", "info");
  };

  const handleCloseLoginModal = () => {
    setIsLoginModalOpen(false);
    if (currentPath === '/login') {
      navigate('/');
    }
  };

  const handleEnterWorkstation = () => {
    if (!token || !user || !isTokenValid(token)) {
      handleLogout();
      setIsLoginModalOpen(true);
      return;
    }
    if (user.role === 'admin') {
      navigate('/admin');
    } else if (user.role === 'constable') {
      navigate('/constable');
    } else if (user.role === 'investigator') {
      navigate('/investigator');
    } else {
      setIsLoginModalOpen(true);
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Global Toast Notification */}
      {toast && (
        <div className="fixed top-20 right-6 z-50 animate-in fade-in slide-in-from-top duration-200">
          <div className={`px-4 py-2.5 rounded-xl shadow-2xl border flex items-center space-x-2.5 text-xs font-semibold ${
            toast.type === 'success' 
              ? 'bg-emerald-950/90 border-emerald-500/40 text-emerald-200 shadow-emerald-950/50' 
              : 'bg-sky-950/90 border-sky-500/40 text-sky-200 shadow-sky-950/50'
          }`}>
            <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* ROUTE 1: PUBLIC CITIZEN CRIME REPORTING PORTAL            */}
      {/* ========================================================= */}
      {(currentPath === '/report-crime' || currentPath === '/portal') ? (
        <PublicReportPortal
          onBackToHome={() => navigate('/')}
        />
      ) : currentPath === '/admin' && user?.role === 'admin' && isTokenValid(token) ? (
        /* ========================================================= */
        /* ROUTE 2: ADMIN WORKSTATION & AUDIT CONSOLE                */
        /* ========================================================= */
        <div className="h-full flex flex-col overflow-hidden">
          <TopNav
            user={user}
            role="admin"
            setRole={setRole}
            cases={cases}
            activeCaseId={activeCaseId}
            setActiveCaseId={setActiveCaseId}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            systemStatus={systemStatus}
            onRefresh={() => {
              fetchCaseDetails(activeCaseId);
              fetchInitialData();
            }}
            onLogout={handleLogout}
            onNavigate={navigate}
            currentPath={currentPath}
          />
          <main className="flex-1 overflow-hidden">
            <AdminDashboard token={token} currentUser={user} />
          </main>
        </div>
      ) : currentPath === '/constable' && isTokenValid(token) ? (
        /* ========================================================= */
        /* ROUTE 3: CONSTABLE WORKSTATION (DIGITAL FIR & INTAKE)     */
        /* ========================================================= */
        <div className="h-full flex flex-col overflow-hidden">
          <TopNav
            user={user}
            role="constable"
            setRole={setRole}
            cases={cases}
            activeCaseId={activeCaseId}
            setActiveCaseId={setActiveCaseId}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            systemStatus={systemStatus}
            onRefresh={() => {
              fetchCaseDetails(activeCaseId);
              fetchInitialData();
              showToast("Network graph and centralities refreshed.", "info");
            }}
            onLogout={handleLogout}
            onNavigate={navigate}
            currentPath={currentPath}
          />
          <main className="flex-1 overflow-hidden">
            <ConstableIntake
              onFIRAdded={handleFIRAdded}
              onDatasetIngested={handleDatasetIngested}
              token={token}
            />
          </main>
        </div>
      ) : currentPath === '/investigator' && isTokenValid(token) ? (
        /* ========================================================= */
        /* ROUTE 4: INVESTIGATOR WORKSTATION (3-PANE GRID)           */
        /* ========================================================= */
        <div className="h-full flex flex-col overflow-hidden">
          <TopNav
            user={user}
            role="investigator"
            setRole={setRole}
            cases={cases}
            activeCaseId={activeCaseId}
            setActiveCaseId={setActiveCaseId}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            systemStatus={systemStatus}
            onRefresh={() => {
              fetchCaseDetails(activeCaseId);
              fetchInitialData();
              showToast("Network graph and centralities refreshed.", "info");
            }}
            isTimelineOpen={centerTab === 'timeline'}
            onToggleTimeline={() => setCenterTab(prev => prev === 'timeline' ? 'graph' : 'timeline')}
            isAIDrawerOpen={isAIDrawerOpen}
            onToggleAIDrawer={() => setIsAIDrawerOpen(prev => !prev)}
            onLogout={handleLogout}
            onNavigate={navigate}
            currentPath={currentPath}
          />

          {/* Investigator Workspace (3-Pane Grid Architecture) */}
          <main className="flex-1 flex overflow-hidden">
            {/* PANE 1 (Col 3 / Left): Entity Directory & Case Meta */}
            <div className="w-80 lg:w-96 shrink-0 h-full">
              <EntityList
                caseData={activeCaseData}
                graphData={graphData}
                selectedNodeId={selectedNodeId}
                onSelectNode={handleSelectNode}
                onOpenEvidenceModal={() => setIsEvidenceModalOpen(true)}
                searchQuery={searchQuery}
              />
            </div>

            {/* PANE 2 (Col 6 / Center): Cytoscape Graph Canvas OR Timeline View */}
            <div className="flex-1 h-full relative flex flex-col overflow-hidden">
              {/* Center Sub-View Switcher Tabs in Pure DIV Grid */}
              <div className="h-10 bg-slate-950 border-b border-slate-800 px-3 flex items-center justify-between text-xs font-mono shrink-0">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setCenterTab('graph')}
                    className={`flex items-center space-x-1.5 px-3 py-1 rounded-lg font-bold transition-all ${
                      centerTab === 'graph'
                        ? 'bg-sky-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`}
                  >
                    <Network className="h-3.5 w-3.5" />
                    <span>Network Graph</span>
                  </button>
                  <button
                    onClick={() => setCenterTab('timeline')}
                    className={`flex items-center space-x-1.5 px-3 py-1 rounded-lg font-bold transition-all ${
                      centerTab === 'timeline'
                        ? 'bg-sky-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5" />
                    <span>Investigation Timeline</span>
                  </button>
                </div>

                <div className="text-[10px] text-slate-500 hidden sm:block">
                  Active Case: <strong className="text-slate-300">{activeCaseId}</strong>
                </div>
              </div>

              {/* Center Content: Graph Canvas or Timeline */}
              <div className="flex-1 relative overflow-hidden">
                {centerTab === 'graph' ? (
                  <GraphCanvas
                    graphData={graphData}
                    selectedNodeId={selectedNodeId}
                    onSelectNode={handleSelectNode}
                    onClearSelection={handleClearSelection}
                  />
                ) : (
                  <InvestigationTimeline
                    caseId={activeCaseId}
                    onSelectEntity={handleSelectNode}
                    onClose={() => setCenterTab('graph')}
                  />
                )}
              </div>
            </div>

            {/* PANE 3 (Col 3 / Right): Composite Risk, XAI Feed & Live Dossier */}
            <div className="w-80 lg:w-96 shrink-0 h-full">
              <IntelligenceReport
                dossierData={dossierData}
                onSelectSuspect={(suspectId) => handleSelectNode(suspectId)}
              />
            </div>
          </main>

          {/* Dynamic Evidence Injection Modal */}
          <EvidenceModal
            isOpen={isEvidenceModalOpen}
            onClose={() => setIsEvidenceModalOpen(false)}
            caseId={activeCaseId}
            graphNodes={graphData.nodes || []}
            onEvidenceInjected={handleEvidenceInjected}
          />

          {/* Deep Entity Inspector Slide-Over */}
          {inspectorNodeId && (
            <NodeInspectorModal
              entityId={inspectorNodeId}
              onClose={() => setInspectorNodeId(null)}
              onOpenEvidenceModalWithSource={(srcId) => {
                setIsEvidenceModalOpen(true);
              }}
            />
          )}

          {/* Claude AI Investigation Assistant Drawer */}
          <AIAssistantDrawer
            isOpen={isAIDrawerOpen}
            onClose={() => setIsAIDrawerOpen(false)}
            activeCaseId={activeCaseId}
            token={token}
          />
        </div>
      ) : (
        /* ========================================================= */
        /* ROUTE 5: PUBLIC PROTOTYPE HOMEPAGE (ROOT / DEFAULT)       */
        /* ========================================================= */
        <HomePage
          onOpenLogin={() => {
            setIsLoginModalOpen(true);
          }}
          onOpenPublicReport={() => navigate('/report-crime')}
          currentUser={token && isTokenValid(token) ? user : null}
          onEnterWorkstation={handleEnterWorkstation}
          onLogout={handleLogout}
        />
      )}

      {/* Police Authentication Modal (Can open from any view) */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={handleCloseLoginModal}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}
