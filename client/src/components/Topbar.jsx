import { Search, RefreshCw, Bell, Activity } from 'lucide-react';

const LABELS = {
  dashboard: 'Dashboard', master: 'Master Tracker', ram: 'Ram ToDo',
  shyam: 'Shyam ToDo', exceptions: 'Exception Queue',
  input: 'Input Requests', templates: 'Templates + SOP',
  company_score: 'Company Quality Score',
};

const SUBS = {
  dashboard: 'Real-time overview of scheduling operations',
  master: 'All active cases across the system',
  ram: 'Priority queue sorted by SLA urgency',
  shyam: 'Priority queue sorted by SLA urgency',
  exceptions: 'Cases requiring immediate attention',
  input: 'Create new scheduling requests',
  templates: 'Standard outreach templates & SOPs',
  company_score: 'Measure company scheduling quality',
};

export default function Topbar({ active, search, onSearch, onRefresh, loading }) {
  return (
    <header className="sticky top-0 z-10 flex items-center gap-3 sm:gap-5 px-4 sm:px-7 py-3 sm:py-4 bg-navy/70 backdrop-blur-2xl border-b border-white/[0.04]">
      {/* Spacer for mobile hamburger */}
      <div className="w-8 lg:hidden" />
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 sm:gap-3">
          <h1 className="text-base sm:text-xl font-extrabold text-white tracking-tight truncate">{LABELS[active]}</h1>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex-shrink-0">
            <Activity size={10} className="text-emerald-400" />
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Live</span>
          </div>
        </div>
        <p className="text-xs text-white/25 mt-0.5 font-medium hidden sm:block truncate">{SUBS[active]}</p>
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="relative group hidden sm:block">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none group-focus-within:text-accent-light transition-colors" />
          <input
            className="input-glass pl-10 w-40 md:w-60 text-sm"
            placeholder="Search cases…"
            value={search}
            onChange={e => onSearch(e.target.value)}
          />
        </div>
        {/* Mobile search icon */}
        <button className="sm:hidden w-9 h-9 rounded-xl bg-white/[0.04] hover:bg-white/[0.07] flex items-center justify-center text-white/25 hover:text-white/60 transition-all duration-200 border border-white/[0.06]">
          <Search size={15} />
        </button>
        <button className="w-9 h-9 rounded-xl bg-white/[0.04] hover:bg-white/[0.07] flex items-center justify-center text-white/25 hover:text-white/60 transition-all duration-200 border border-white/[0.06] relative hidden sm:flex">
          <Bell size={15} />
          <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full shadow-[0_0_6px_rgba(239,68,68,0.5)]" />
        </button>
        <button onClick={onRefresh} disabled={loading} className="btn-glass flex items-center gap-2 text-xs font-semibold">
          <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
          <span className="hidden sm:inline">{loading ? 'Syncing…' : 'Refresh'}</span>
        </button>
      </div>
    </header>
  );
}
