import React from 'react';
import { 
  Shield, 
  Search, 
  Activity, 
  UserCheck, 
  Sparkles,
  RefreshCw,
  FolderGit2,
  Clock,
  LogOut,
  SlidersHorizontal,
  Flame,
  Globe,
  Settings,
  ShieldAlert,
  User,
  Home
} from 'lucide-react';

export default function TopNav({
  user,
  role,
  setRole,
  cases = [],
  activeCaseId,
  setActiveCaseId,
  searchQuery,
  setSearchQuery,
  systemStatus,
  onRefresh,
  isTimelineOpen,
  onToggleTimeline,
  isAIDrawerOpen,
  onToggleAIDrawer,
  currentView,
  onSwitchView,
  onLogout,
  onNavigate,
  currentPath
}) {
  const activeCase = cases.find((c) => c.case_id === activeCaseId) || cases[0];

  const roleColors = {
    admin: 'bg-purple-950/80 text-purple-300 border-purple-500/40',
    investigator: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
    constable: 'bg-sky-950/80 text-sky-300 border-sky-500/40',
    public: 'bg-slate-800 text-slate-300 border-slate-700'
  };

  return (
    <header className="h-16 border-b border-slate-800 bg-slate-950/95 backdrop-blur-md px-4 flex items-center justify-between z-30 sticky top-0 font-sans">
      {/* 1. Platform Title & Badge */}
      <div 
        onClick={() => onNavigate && onNavigate('/')}
        className="flex items-center space-x-3 shrink-0 cursor-pointer group select-none"
        title="Return to Prototype Home"
      >
        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-sky-600 via-indigo-600 to-amber-600 flex items-center justify-center shadow-lg shadow-sky-500/20 border border-sky-400/30 group-hover:scale-105 transition-transform">
          <Shield className="h-5 w-5 text-white" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <span className="font-extrabold tracking-wider text-base text-slate-100 font-mono group-hover:text-sky-300 transition-colors">
              THE THIRD EYE
            </span>
          </div>
        </div>
      </div>

      {/* 2. Middle Controls: Case Selector, Search, Urgency */}
      <div className="flex items-center space-x-3">
        {/* Case Selector Dropdown (When in investigation view) */}
        {cases.length > 0 && currentView !== 'admin' && (
          <div className="hidden md:flex items-center bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 focus-within:border-sky-500 transition-colors">
            <FolderGit2 className="h-4 w-4 text-sky-400 mr-2 shrink-0" />
            <div className="flex flex-col">
              <label className="text-[9px] uppercase font-bold tracking-wider text-slate-400">
                Active Case
              </label>
              <select
                value={activeCaseId}
                onChange={(e) => setActiveCaseId(e.target.value)}
                className="bg-transparent text-xs font-semibold text-slate-200 outline-none cursor-pointer pr-3"
              >
                {cases.map((c) => (
                  <option key={c.case_id} value={c.case_id} className="bg-slate-900 text-slate-200">
                    [{c.case_id}] {c.title?.length > 32 ? c.title.slice(0, 32) + '...' : c.title}
                  </option>
                ))}
              </select>
            </div>
            {activeCase?.golden_hour_active && (
              <span className="ml-2 text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse flex items-center space-x-1 shrink-0">
                <Flame className="h-2.5 w-2.5" />
                <span>GOLDEN HOUR</span>
              </span>
            )}
          </div>
        )}

        {/* Global Search Bar */}
        <div className="relative w-48 sm:w-60 lg:w-72">
          <Search className="h-3.5 w-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search suspect, plate, phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900/90 border border-slate-800 text-xs text-slate-200 pl-8 pr-3 py-1.5 rounded-lg placeholder-slate-500 focus:outline-none focus:border-sky-500 font-mono"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-xs"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* 3. Action Buttons & User Profile */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        {/* Home Navigation Button */}
        {onNavigate && (
          <button
            onClick={() => onNavigate('/')}
            className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-850 text-xs font-mono font-bold flex items-center space-x-1.5 transition"
            title="Return to Prototype Home / Public Portal"
          >
            <Home className="h-3.5 w-3.5 text-sky-400" />
            <span className="hidden lg:inline">Home</span>
          </button>
        )}

        {/* Timeline Toggle */}
        {role === 'investigator' && onToggleTimeline && (
          <button
            onClick={onToggleTimeline}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center space-x-1.5 transition ${
              isTimelineOpen
                ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30'
                : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-850'
            }`}
            title="Toggle Chronological Investigation Timeline"
          >
            <Clock className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Timeline</span>
          </button>
        )}

        {/* AI Assistant Button */}
        {role === 'investigator' && onToggleAIDrawer && (
          <button
            onClick={onToggleAIDrawer}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center space-x-1.5 transition ${
              isAIDrawerOpen
                ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/40'
                : 'bg-gradient-to-r from-amber-600/20 to-amber-700/20 border border-amber-500/40 text-amber-300 hover:bg-amber-600/30'
            }`}
            title="Open AI Investigation Assistant"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
            <span className="hidden sm:inline">AI Assistant</span>
          </button>
        )}

        {/* Admin Navigation Switcher */}
        {user?.role === 'admin' && (
          <button
            onClick={() => {
              if (onNavigate) {
                onNavigate(currentPath === '/admin' ? '/investigator' : '/admin');
              } else if (onSwitchView) {
                onSwitchView(currentView === 'admin' ? 'app' : 'admin');
              }
            }}
            className="px-2.5 py-1.5 rounded-lg bg-purple-950/60 border border-purple-500/40 text-purple-300 text-xs font-mono font-bold hover:bg-purple-900/60 transition flex items-center space-x-1"
          >
            <Settings className="h-3.5 w-3.5" />
            <span className="hidden md:inline">
              {currentPath === '/admin' || currentView === 'admin' ? 'Investigator Suite' : 'Admin Console'}
            </span>
          </button>
        )}

        {/* Role Toggle Switcher (For demo/testing role simulation) */}
        {user?.role !== 'admin' && (
          <div className="hidden xl:flex bg-slate-900 border border-slate-800 p-1 rounded-xl shadow-inner">

            <button
              onClick={() => {
                if (setRole) setRole('investigator');
                if (onNavigate) onNavigate('/investigator');
              }}
              className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                role === 'investigator'
                  ? 'bg-amber-600 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sparkles className="h-3 w-3" />
              <span>Investigator</span>
            </button>
          </div>
        )}

        {/* Refresh Graph Button */}
        {onRefresh && (
          <button
            onClick={onRefresh}
            title="Refresh Network Graph and Centrality"
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-sky-400 hover:border-sky-500/40 transition-colors"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>
        )}

        {/* User Profile Badge */}
        {user ? (
          <div className="flex items-center space-x-2 pl-2 border-l border-slate-800">
            <div className="hidden md:flex flex-col text-right">
              <span className="text-xs font-bold text-slate-200 font-mono leading-tight">
                {user.full_name || user.username}
              </span>
              <div className="flex items-center justify-end space-x-1 mt-0.5">
                {user.badge_number && (
                  <span className="text-[9px] font-mono text-slate-400">
                    {user.badge_number}
                  </span>
                )}
                <span
                  className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded uppercase border ${
                    roleColors[user.role] || roleColors.constable
                  }`}
                >
                  {user.role}
                </span>
              </div>
            </div>

            {/* Logout Trigger */}
            <button
              onClick={onLogout}
              title="Sign Out of Station Workstation"
              className="p-2 rounded-lg bg-slate-900 hover:bg-rose-950/60 border border-slate-800 hover:border-rose-500/40 text-slate-400 hover:text-rose-300 transition"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          /* Unauthenticated Health Pulse */
          <div className="flex items-center space-x-1.5 bg-slate-900/80 border border-slate-800 px-2.5 py-1.5 rounded-lg">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-mono font-medium text-slate-400">
              {systemStatus?.nodes_loaded || 0}N / {systemStatus?.edges_loaded || 0}E
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
