export default function RiskBadge({ risk }) {
  const config = {
    Green:  { cls: 'pill-green', dot: 'bg-emerald-400' },
    Amber:  { cls: 'pill-amber', dot: 'bg-amber-400' },
    Red:    { cls: 'pill-red',   dot: 'bg-red-400' },
    Black:  { cls: 'pill-black', dot: 'bg-white/50' },
    Closed: { cls: 'pill-closed', dot: 'bg-slate-400' },
  };
  const c = config[risk] || config.Closed;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide ${c.cls}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      {risk || '—'}
    </span>
  );
}
