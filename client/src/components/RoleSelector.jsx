import { Crown, User, Users, Sparkles, Shield, Zap } from 'lucide-react';

const ROLES = [
  { id: 'Manager', Icon: Crown, label: 'Manager', sub: 'Full dashboard & oversight', gradient: 'from-accent via-purple-500 to-fuchsia-500', ring: 'ring-accent/30', badge: 'Strategic View', BadgeIcon: Shield },
  { id: 'Ram',     Icon: User,  label: 'Ram',     sub: 'Priority scheduling queue', gradient: 'from-cyan via-blue-500 to-indigo-500', ring: 'ring-cyan/30', badge: 'Operator', BadgeIcon: Zap },
  { id: 'Shyam',   Icon: Users, label: 'Shyam',   sub: 'Priority scheduling queue', gradient: 'from-amber-400 via-orange-500 to-rose-500', ring: 'ring-amber-400/30', badge: 'Operator', BadgeIcon: Zap },
];

export default function RoleSelector({ onSelect }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-navy px-6 relative overflow-hidden">
      {/* Mesh gradient background */}
      <div className="absolute inset-0 bg-mesh-gradient" />
      
      {/* Animated ambient orbs */}
      <div className="absolute top-1/4 -left-40 w-[500px] h-[500px] bg-accent/[0.07] rounded-full blur-[150px] pointer-events-none animate-float" />
      <div className="absolute bottom-1/4 -right-40 w-[500px] h-[500px] bg-cyan/[0.07] rounded-full blur-[150px] pointer-events-none animate-float-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-500/[0.03] rounded-full blur-[180px] pointer-events-none" />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      <div className="text-center mb-12 sm:mb-20 animate-fade-in relative z-10">
        <div className="relative inline-block mb-8">
          <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-accent via-purple-500 to-cyan mx-auto flex items-center justify-center shadow-glow-lg relative">
            <span className="text-2xl sm:text-4xl font-black text-white relative z-10">W</span>
          </div>
          <div className="absolute -inset-4 rounded-[28px] bg-gradient-to-br from-accent/20 to-cyan/20 blur-xl -z-10 animate-pulse-soft" />
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-3 sm:mb-4">
          Scheduling <span className="text-gradient">Control Tower</span>
        </h1>
        <p className="text-white/35 text-sm sm:text-lg font-medium flex items-center justify-center gap-2">
          <Sparkles size={16} className="text-accent-light" />
          Failure-aware operations platform
          <Sparkles size={16} className="text-cyan" />
        </p>
      </div>

      <div className="flex gap-4 sm:gap-8 flex-wrap justify-center relative z-10 px-4">
        {ROLES.map((r, i) => (
          <button
            key={r.id}
            onClick={() => onSelect(r.id)}
            className={`group relative glass-card p-6 sm:p-10 flex flex-col items-center gap-4 sm:gap-6 w-full max-w-[280px] sm:w-64 cursor-pointer hover:scale-[1.03] hover:border-white/[0.15] ${r.ring} hover:ring-2 transition-all duration-500`}
            style={{ animationDelay: `${i * 120}ms`, animation: 'slideUp 0.6s cubic-bezier(0.16,1,0.3,1) both' }}
          >
            {/* Top badge */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-navy-50 border border-white/[0.1] text-[10px] font-bold text-white/40 uppercase tracking-widest flex items-center gap-1.5">
              <r.BadgeIcon size={10} /> {r.badge}
            </div>
            
            {/* Icon with animated border */}
            <div className="relative">
              <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br ${r.gradient} flex items-center justify-center shadow-lg group-hover:shadow-glow transition-all duration-500 group-hover:scale-105`}>
                <r.Icon size={28} className="text-white" strokeWidth={1.5} />
              </div>
              <div className={`absolute -inset-2 rounded-[20px] bg-gradient-to-br ${r.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
            </div>

            <div className="text-center">
              <div className="text-white font-extrabold text-lg sm:text-xl mb-1.5">{r.label}</div>
              <div className="text-white/35 text-xs leading-relaxed">{r.sub}</div>
            </div>

            {/* Bottom arrow indicator */}
            <div className="w-8 h-8 rounded-full bg-white/[0.04] group-hover:bg-white/[0.08] flex items-center justify-center transition-all duration-300 group-hover:translate-y-1">
              <svg width="12" height="12" viewBox="0 0 12 12" className="text-white/30 group-hover:text-white/70 transition-colors">
                <path d="M6 2v8M3 7l3 3 3-3" stroke="currentColor" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </button>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-20 text-center relative z-10 animate-fade-in" style={{ animationDelay: '0.6s' }}>
        <p className="text-white/15 text-xs tracking-wider">WEEKDAY · RIGHT PERSON · RIGHT TIME · RIGHT OUTCOME</p>
      </div>
    </div>
  );
}
