import { Building2, AlertOctagon, Target, Clock, Hourglass, ArrowUpRight, ArrowDownRight, CheckCircle2 } from 'lucide-react';

function KpiCard({ title, value, sub, icon: Icon, colorClass, trend, up }) {
  return (
    <div className="glass-card p-4 sm:p-5 group hover:bg-white/[0.02] transition-all duration-300 relative overflow-hidden animate-count-up">
      <div className={`absolute inset-0 bg-gradient-to-br ${colorClass} opacity-0 group-hover:opacity-[0.04] transition-opacity duration-500`} />
      <div className="flex gap-4 relative">
        <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${colorClass} shadow-lg flex-shrink-0 group-hover:shadow-glow group-hover:scale-105 transition-all duration-300`}>
          <Icon className="text-white" size={20} strokeWidth={1.5} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[10px] font-bold text-white/30 uppercase tracking-[0.1em] mb-1 truncate">{title}</div>
          <div className="text-xl sm:text-2xl font-black text-white leading-none tracking-tight">{value}</div>
          <div className="flex items-center gap-2 mt-1.5">
            {sub && <span className="text-[10px] font-medium text-white/20 truncate">{sub}</span>}
            {trend && (
              <span className={`flex items-center gap-0.5 text-[10px] font-bold ${up ? 'text-emerald-400' : 'text-red-400'}`}>
                {up ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />} {trend}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CompanyScore() {
  const MOCK_COMPANIES = [
    { name: 'Alpha Labs', requests: 312, broken: 2.1, noslot: 3.0, dup: 1.2, respTime: 2.4, success: 92.4, delay: 5.3, score: 92 },
    { name: 'Beta Systems', requests: 288, broken: 1.8, noslot: 4.2, dup: 1.0, respTime: 3.1, success: 88.7, delay: 6.8, score: 87 },
    { name: 'Gamma Solutions', requests: 276, broken: 5.6, noslot: 8.1, dup: 3.3, respTime: 5.7, success: 78.9, delay: 12.4, score: 72 },
    { name: 'Delta Technologies', requests: 254, broken: 7.2, noslot: 9.4, dup: 2.8, respTime: 6.3, success: 71.1, delay: 16.7, score: 66 },
    { name: 'Epsilon Partners', requests: 230, broken: 12.6, noslot: 15.3, dup: 4.9, respTime: 9.2, success: 59.8, delay: 22.1, score: 48 },
    { name: 'Zeta Enterprises', requests: 198, broken: 18.7, noslot: 17.6, dup: 6.1, respTime: 11.4, success: 48.5, delay: 29.3, score: 34 },
    { name: 'Theta Corp', requests: 176, broken: 22.3, noslot: 19.2, dup: 5.6, respTime: 13.8, success: 41.2, delay: 35.6, score: 28 },
    { name: 'Iota Industries', requests: 164, broken: 6.1, noslot: 10.7, dup: 3.0, respTime: 6.9, success: 69.2, delay: 18.2, score: 64 },
  ];

  const getScoreConfig = (score) => {
    if (score >= 80) return { label: 'Excellent', cls: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/25', bar: 'from-emerald-400 to-emerald-600' };
    if (score >= 60) return { label: 'Good', cls: 'bg-amber-500/15 text-amber-400 border-amber-500/25', bar: 'from-amber-400 to-amber-600' };
    if (score >= 50) return { label: 'Fair', cls: 'bg-orange-500/15 text-orange-400 border-orange-500/25', bar: 'from-orange-400 to-orange-600' };
    return { label: 'Poor', cls: 'bg-red-500/15 text-red-400 border-red-500/25', bar: 'from-red-400 to-red-600' };
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="mb-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-2 tracking-tight">Company Quality Score</h1>
        <p className="text-white/30 text-sm font-medium">Measure company scheduling experience and partnership quality.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        <KpiCard title="Total Companies" value="18" sub="Active in period" icon={Building2} colorClass="from-indigo-500 to-purple-600" trend="+3" up />
        <KpiCard title="High Blocker Rate" value="4" sub="≥ 20% blocker rate" icon={AlertOctagon} colorClass="from-rose-500 to-red-600" trend="-1" up={false} />
        <KpiCard title="Avg Success %" value="76.2%" sub="Across all companies" icon={Target} colorClass="from-orange-500 to-amber-600" trend="+2.1%" up />
        <KpiCard title="Avg Response Time" value="6.1h" sub="To blockers" icon={Clock} colorClass="from-emerald-500 to-teal-600" trend="-0.4h" up={false} />
        <KpiCard title="Avg Delay Hours" value="14.3h" sub="All companies" icon={Hourglass} colorClass="from-cyan to-blue-600" />
      </div>

      <div className="glass-card overflow-hidden">
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-white/[0.04] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="text-sm font-bold text-white">Company Metrics</div>
            <div className="text-[10px] text-white/20 font-medium mt-0.5">Click on a company row to view detailed blocker breakdown</div>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[10px] font-bold text-white/20">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400" /> Low (&lt;10%)</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-400" /> Medium (10-20%)</span>
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-400" /> High (&gt;20%)</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[800px]">
            <thead>
              <tr className="border-b border-white/[0.04] text-[9px] font-black text-white/20 uppercase tracking-[0.14em]">
                <th className="py-4 px-6">Company</th>
                <th className="py-4 px-5 text-center">Broken Links</th>
                <th className="py-4 px-5 text-center">No Slots</th>
                <th className="py-4 px-5 text-center">Dup. Requests</th>
                <th className="py-4 px-5 text-center">Avg Response</th>
                <th className="py-4 px-5 text-center">Success %</th>
                <th className="py-4 px-5 text-center">Delay</th>
                <th className="py-4 px-6 text-right">Quality Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.03]">
              {MOCK_COMPANIES.map((c, idx) => {
                const cfg = getScoreConfig(c.score);
                const getBlocColor = (v) => v > 15 ? 'text-red-400' : v > 8 ? 'text-amber-400' : 'text-white/50';
                return (
                  <tr key={c.name} className="hover:bg-white/[0.015] transition-colors cursor-pointer group" style={{ animationDelay: `${idx * 40}ms`, animation: 'fadeIn 0.3s ease-out both' }}>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-white/[0.04] flex items-center justify-center text-[10px] font-black text-white/40 uppercase">
                          {c.name.split(' ').map(w => w[0]).join('').slice(0,2)}
                        </div>
                        <div>
                          <div className="font-bold text-white group-hover:text-accent-light transition-colors text-sm">{c.name}</div>
                          <div className="text-[10px] text-white/20 font-medium">{c.requests} requests</div>
                        </div>
                      </div>
                    </td>
                    <td className={`py-4 px-5 text-center text-xs font-bold ${getBlocColor(c.broken)}`}>{c.broken}%</td>
                    <td className={`py-4 px-5 text-center text-xs font-bold ${getBlocColor(c.noslot)}`}>{c.noslot}%</td>
                    <td className={`py-4 px-5 text-center text-xs font-bold ${getBlocColor(c.dup)}`}>{c.dup}%</td>
                    <td className="py-4 px-5 text-center text-xs text-white/50 font-medium">{c.respTime}h</td>
                    <td className="py-4 px-5 text-center text-xs font-bold text-white/60">{c.success}%</td>
                    <td className="py-4 px-5 text-center text-xs text-white/40 font-medium">{c.delay}h</td>
                    <td className="py-4 px-6">
                      <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                            <div className={`h-full rounded-full bg-gradient-to-r ${cfg.bar}`} style={{ width: `${c.score}%` }} />
                          </div>
                          <span className="text-base font-black text-white w-7 text-right">{c.score}</span>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${cfg.cls}`}>{cfg.label}</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
