import { FileX } from 'lucide-react';
import RiskBadge from './RiskBadge.jsx';

const OUTCOMES = [
  'Scheduled with Proof', 'No Answer', 'Candidate Promised',
  'Need More Time', 'Link Issue', 'Not Interested', 'Wrong Contact', 'Escalate'
];

const HEADERS = ['#','Candidate','Company','Round','Owner','SLA','Status','Next Action','Outcome'];

export default function CaseTable({ cases, onRowClick, onOutcome }) {
  if (cases.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-20 text-white/20">
        <div className="w-14 h-14 rounded-2xl bg-white/[0.03] flex items-center justify-center">
          <FileX size={24} className="text-white/15" />
        </div>
        <p className="text-sm font-medium">No cases found</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1000px]">
        <thead>
          <tr className="border-b border-white/[0.06]">
            {HEADERS.map(h => (
              <th key={h} className="px-4 py-3.5 text-[9px] font-black text-white/20 uppercase tracking-[0.14em] text-left whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {cases.map((item, idx) => {
            const isException = item.exceptionFlag || ['Red','Black'].includes(item.slaRisk);
            return (
              <tr
                key={item._id}
                onClick={() => onRowClick(item)}
                className={`border-b border-white/[0.03] cursor-pointer transition-all duration-150 group ${
                  isException ? 'bg-red-500/[0.03] hover:bg-red-500/[0.06]' : 'hover:bg-white/[0.02]'
                }`}
                style={{ animationDelay: `${idx * 20}ms`, animation: idx < 15 ? 'fadeIn 0.3s ease-out both' : 'none' }}
              >
                <td className="px-4 py-3.5">
                  <span className="font-mono text-[11px] text-accent-light/70 bg-accent/[0.06] px-1.5 py-0.5 rounded">{item.requestId}</span>
                </td>
                <td className="px-4 py-3.5">
                  <div className="text-sm font-semibold text-white group-hover:text-accent-light transition-colors">{item.candidate}</div>
                  <div className="text-[11px] text-white/20 mt-0.5">{item.candidateEmail}</div>
                </td>
                <td className="px-4 py-3.5">
                  <div className="text-sm font-medium text-white/70">{item.company}</div>
                  <div className="text-[11px] text-white/20 mt-0.5">{item.interviewer}</div>
                </td>
                <td className="px-4 py-3.5 text-xs text-white/40 font-medium">{item.round}</td>
                <td className="px-4 py-3.5">
                  <span className="text-xs font-bold text-white/50 bg-white/[0.04] px-2 py-1 rounded-md">{item.owner}</span>
                </td>
                <td className="px-4 py-3.5">
                  <RiskBadge risk={item.slaRisk} />
                  <div className="text-[10px] text-white/15 mt-1 font-mono tabular-nums">{item.slaLeftHours}h left</div>
                </td>
                <td className="px-4 py-3.5 text-xs text-white/35 max-w-[140px] font-medium">{item.currentStatus}</td>
                <td className="px-4 py-3.5 text-[11px] text-white/25 max-w-[200px] leading-relaxed">{item.nextBestAction}</td>
                <td className="px-4 py-3.5" onClick={e => e.stopPropagation()}>
                  <select
                    className="input-glass py-1.5 px-2.5 text-[11px] w-32 font-medium"
                    defaultValue=""
                    key={item._id + item.currentStatus}
                    onChange={e => { if (e.target.value) onOutcome(item._id, e.target.value); }}
                  >
                    <option value="">Select…</option>
                    {OUTCOMES.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
