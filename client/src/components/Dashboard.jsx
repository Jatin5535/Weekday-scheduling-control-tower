import {
  LayoutDashboard, CheckCircle2, ShieldCheck,
  AlertTriangle, Clock3, Users, TrendingUp, Zap, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import RiskBadge from './RiskBadge.jsx';

const KPI = [
  { key: 'total',       label: 'Total Requests',      icon: LayoutDashboard, color: 'from-indigo-500 to-purple-600',   getValue: d => d.total, trend: '+12%', up: true },
  { key: 'grossSla',    label: 'Gross SLA',            icon: CheckCircle2,    color: 'from-emerald-500 to-teal-500', getValue: d => `${d.grossSla}%`, sub: 'Scheduled within 24h', trend: '+3%', up: true },
  { key: 'ctrlSla',     label: 'Controllable SLA',     icon: ShieldCheck,     color: 'from-cyan to-sky-500', getValue: d => `${d.controllableSla}%`, sub: 'Excl. uncontrollable', trend: '+5%', up: true },
  { key: 'exceptions',  label: 'Exceptions',           icon: AlertTriangle,   color: 'from-rose-500 to-red-600', getValue: d => d.exceptions, sub: 'Red + Black + flagged', trend: '-8%', up: false },
  { key: 'pending',     label: 'Verification Pending', icon: Clock3,          color: 'from-amber-500 to-orange-500', getValue: d => d.verificationPending },
  { key: 'split',       label: 'Ram / Shyam',          icon: Users,           color: 'from-violet-500 to-fuchsia-600', getValue: d => `${d.byOwner?.Ram||0} / ${d.byOwner?.Shyam||0}`, sub: 'Active by owner' },
];

const SLA_BARS = [
  { key: 'Green',  color: 'from-emerald-400 to-emerald-600', dot: 'bg-emerald-400', label: 'Green' },
  { key: 'Amber',  color: 'from-amber-400 to-amber-600',   dot: 'bg-amber-400', label: 'Amber' },
  { key: 'Red',    color: 'from-red-400 to-red-600',        dot: 'bg-red-400', label: 'Red' },
  { key: 'Black',  color: 'from-white/40 to-white/20',      dot: 'bg-white/50', label: 'Black' },
  { key: 'Closed', color: 'from-slate-400 to-slate-600',    dot: 'bg-slate-400', label: 'Closed' },
];

export default function Dashboard({ dashboard, urgentCases, onCaseClick }) {
  if (!dashboard) return (
    <div className="flex flex-col items-center justify-center gap-4 py-24 text-white/30">
      <div className="w-10 h-10 border-2 border-white/[0.06] border-t-accent rounded-full animate-spin" />
      <span className="text-sm font-medium">Loading dashboard…</span>
    </div>
  );

  const { total, byRisk = {}, byOwner = {} } = dashboard;
  const ramCount = byOwner.Ram || 0;
  const shyamCount = byOwner.Shyam || 0;
  const maxOwner = Math.max(ramCount, shyamCount, 1);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {KPI.map((k, i) => (
          <div
            key={k.key}
            className="glass-card p-4 sm:p-6 group relative overflow-hidden animate-count-up"
            style={{ animationDelay: `${i * 80}ms`, animationFillMode: 'both' }}
          >
            {/* Subtle gradient background on hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${k.color} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500`} />
            
            <div className="flex items-start gap-4 relative">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${k.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:shadow-glow group-hover:scale-105 transition-all duration-300`}>
                <k.icon size={20} className="text-white" strokeWidth={1.5} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-bold text-white/30 uppercase tracking-[0.1em] mb-1">{k.label}</div>
                <div className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-none">{k.getValue(dashboard)}</div>
                <div className="flex items-center gap-2 mt-2">
                  {k.sub && <span className="text-[11px] text-white/20 font-medium">{k.sub}</span>}
                  {k.trend && (
                    <span className={`flex items-center gap-0.5 text-[10px] font-bold ${k.up ? 'text-emerald-400' : 'text-red-400'}`}>
                      {k.up ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />} {k.trend}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-5">
        {/* SLA Distribution */}
        <div className="lg:col-span-3 glass-card p-4 sm:p-6">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
              <TrendingUp size={16} className="text-accent-light" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">SLA Distribution</div>
              <div className="text-[10px] text-white/20 font-medium">Breakdown by risk level</div>
            </div>
          </div>
          <div className="space-y-4">
            {SLA_BARS.map(s => {
              const count = byRisk[s.key] || 0;
              const pct = total ? Math.round((count / total) * 100) : 0;
              return (
                <div key={s.key} className="group flex items-center gap-4">
                  <div className="flex items-center gap-2 w-16">
                    <div className={`w-2 h-2 rounded-full ${s.dot}`} />
                    <span className="text-xs font-semibold text-white/40 group-hover:text-white/60 transition-colors">{s.label}</span>
                  </div>
                  <div className="flex-1 h-2.5 bg-white/[0.04] rounded-full overflow-hidden">
                    <div className={`h-full rounded-full bg-gradient-to-r ${s.color} transition-all duration-1000 ease-out`} style={{ width: `${pct}%` }} />
                  </div>
                  <div className="flex items-baseline gap-1.5 w-14 justify-end">
                    <span className="text-sm font-bold text-white">{count}</span>
                    <span className="text-[10px] text-white/20 font-medium">{pct}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Workload */}
        <div className="lg:col-span-2 glass-card p-4 sm:p-6">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-8 h-8 rounded-lg bg-cyan/10 flex items-center justify-center">
              <Users size={16} className="text-cyan" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Workload Split</div>
              <div className="text-[10px] text-white/20 font-medium">Active cases by operator</div>
            </div>
          </div>
          {[{ name: 'Ram', count: ramCount, color: 'from-cyan to-blue-500', dot: 'bg-cyan' },
            { name: 'Shyam', count: shyamCount, color: 'from-amber-400 to-rose-500', dot: 'bg-amber-400' }
          ].map(w => (
            <div key={w.name} className="flex items-center gap-4 mb-5 last:mb-0">
              <div className="flex items-center gap-2 w-16">
                <div className={`w-2 h-2 rounded-full ${w.dot}`} />
                <span className="text-sm font-bold text-white">{w.name}</span>
              </div>
              <div className="flex-1 h-3 bg-white/[0.04] rounded-full overflow-hidden">
                <div className={`h-full rounded-full bg-gradient-to-r ${w.color} transition-all duration-1000 ease-out`} style={{ width: `${Math.round((w.count / maxOwner) * 100)}%` }} />
              </div>
              <span className="text-lg font-black text-white w-10 text-right">{w.count}</span>
            </div>
          ))}
          <div className="mt-5 pt-4 border-t border-white/[0.04]">
            <div className="text-[11px] text-white/20 font-medium flex items-center gap-1.5">
              {ramCount === shyamCount
                ? <><CheckCircle2 size={11} className="text-emerald-400" /> Even split — balanced</>
                : <><AlertTriangle size={11} className="text-amber-400" /> {ramCount > shyamCount ? 'Ram' : 'Shyam'} has {Math.abs(ramCount - shyamCount)} more</>
              }
            </div>
          </div>
        </div>
      </div>

      {/* Urgent Cases */}
      <div className="glass-card overflow-hidden">
        <div className="flex items-center gap-3 px-6 py-4 border-b border-white/[0.04]">
          <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center">
            <Zap size={16} className="text-red-400" />
          </div>
          <div className="flex-1">
            <div className="text-sm font-bold text-white">Urgent Cases</div>
            <div className="text-[10px] text-white/20 font-medium">Red & Black SLA — needs immediate action</div>
          </div>
          <span className="text-xs font-bold text-white/20">{urgentCases.length} cases</span>
        </div>
        {urgentCases.length === 0 ? (
          <div className="flex items-center justify-center gap-3 py-12 text-white/20">
            <CheckCircle2 size={18} className="text-emerald-400/50" />
            <span className="text-sm font-medium">All clear — no urgent cases!</span>
          </div>
        ) : (
          <div className="divide-y divide-white/[0.03]">
            {urgentCases.map(item => (
              <div
                key={item._id}
                onClick={() => onCaseClick(item)}
                className="flex items-center gap-4 px-6 py-3.5 hover:bg-white/[0.02] cursor-pointer transition-colors duration-150 group"
              >
                <RiskBadge risk={item.slaRisk} />
                <span className="text-sm font-semibold text-white flex-1 group-hover:text-accent-light transition-colors">{item.candidate}</span>
                <span className="text-xs text-white/25 font-medium">{item.company}</span>
                <span className="text-xs text-white/15 font-mono">{item.round}</span>
                <span className="text-xs text-white/20 font-bold tabular-nums">{item.slaLeftHours}h</span>
                <span className="text-[10px] text-white/15 font-medium uppercase tracking-wider">{item.owner}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
