import {
  LayoutDashboard, ListChecks, User, Users, BarChart3,
  AlertTriangle, PlusCircle, FileText, LogOut, ChevronRight, X
} from 'lucide-react';

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, section: 'Views' },
  { id: 'master',    label: 'Master Tracker', icon: ListChecks, section: 'Views' },
  { id: 'company_score', label: 'Company Score', icon: BarChart3, section: 'Views' },
  { id: 'ram',       label: 'Ram ToDo', icon: User, section: 'Queues' },
  { id: 'shyam',     label: 'Shyam ToDo', icon: User, section: 'Queues' },
  { id: 'exceptions',label: 'Exception Queue', icon: AlertTriangle, section: 'Queues' },
  { id: 'input',     label: 'Input Requests', icon: PlusCircle, section: 'Actions' },
  { id: 'templates', label: 'Templates + SOP', icon: FileText, section: 'Actions' },
];

export default function Sidebar({ active, role, onTab, onSwitchRole, exceptionCount, mobileOpen, onClose }) {
  const sections = [...new Set(TABS.map(t => t.section))];
  const roleGradient = {
    Manager: 'from-accent to-purple-500',
    Ram: 'from-cyan to-blue-500',
    Shyam: 'from-amber-400 to-orange-500'
  }[role] || 'from-accent to-purple-500';

  const roleColor = { Manager: 'bg-accent', Ram: 'bg-cyan', Shyam: 'bg-amber-400' }[role] || 'bg-accent';

  return (
    <aside className={`
      w-[270px] flex-shrink-0 bg-navy-50/95 backdrop-blur-2xl border-r border-white/[0.06] flex flex-col h-screen overflow-y-auto
      fixed lg:sticky top-0 z-40
      transition-transform duration-300 ease-out
      ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
    `}>
      {/* Brand */}
      <div className="flex items-center gap-3.5 px-5 py-6 border-b border-white/[0.04]">
        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${roleGradient} flex items-center justify-center shadow-glow flex-shrink-0 relative`}>
          <span className="text-lg font-black text-white">W</span>
          <div className={`absolute -inset-1 rounded-[14px] bg-gradient-to-br ${roleGradient} opacity-30 blur-lg -z-10`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-extrabold text-white leading-tight tracking-tight">Control Tower</div>
          <div className="text-[11px] text-white/25 font-medium">Weekday Scheduling</div>
        </div>
        {/* Close button on mobile */}
        <button onClick={onClose} className="lg:hidden w-8 h-8 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] flex items-center justify-center text-white/30 hover:text-white transition-all">
          <X size={16} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-2">
        {sections.map(section => (
          <div key={section}>
            <div className="px-3 pt-6 pb-2 text-[9px] font-black uppercase tracking-[0.18em] text-white/15">{section}</div>
            {TABS.filter(t => t.section === section).map(tab => {
              const isActive = active === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-all duration-200 mb-0.5 group relative ${
                    isActive
                      ? 'bg-accent/15 text-white'
                      : 'text-white/35 hover:text-white/70 hover:bg-white/[0.03]'
                  }`}
                >
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-accent shadow-[0_0_8px_rgba(99,102,241,0.5)]" />
                  )}
                  <tab.icon size={16} className={`transition-colors duration-200 ${isActive ? 'text-accent-light' : 'text-white/25 group-hover:text-white/50'}`} strokeWidth={isActive ? 2 : 1.5} />
                  <span className="flex-1 text-left">{tab.label}</span>
                  {tab.id === 'exceptions' && exceptionCount > 0 && (
                    <span className="text-[10px] font-bold bg-red-500/90 text-white rounded-full px-2 py-0.5 min-w-[22px] text-center shadow-[0_0_12px_rgba(239,68,68,0.3)] animate-pulse-soft">{exceptionCount}</span>
                  )}
                  {isActive && <ChevronRight size={12} className="text-accent-light/50 hidden sm:block" />}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Role badge */}
      <div className="mx-3 mb-4">
        <div className="p-4 glass-surface-accent flex items-center gap-3 relative overflow-hidden">
          <div className={`absolute inset-0 bg-gradient-to-r ${roleGradient} opacity-[0.03]`} />
          <div className="relative flex items-center gap-3 flex-1 min-w-0">
            <div className="relative">
              <div className={`glow-dot ${roleColor}`} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-white truncate">{role}</div>
              <div className="text-[10px] text-white/25 font-medium">Active session</div>
            </div>
          </div>
          <button onClick={onSwitchRole} className="w-7 h-7 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] flex items-center justify-center text-white/20 hover:text-white/60 transition-all duration-200" title="Switch role">
            <LogOut size={13} />
          </button>
        </div>
      </div>
    </aside>
  );
}
