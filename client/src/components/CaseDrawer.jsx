import { useState } from 'react';
import { X, MessageCircle, Mail, Phone, Building, CheckCircle2, History, Calendar, FileText, Shield, Clock, Target, AlertOctagon, Clipboard, Sparkles, Copy, Check } from 'lucide-react';
import RiskBadge from './RiskBadge.jsx';
import { api } from '../api.js';

const OUTCOMES = [
  'Scheduled with Proof','No Answer','Candidate Promised',
  'Need More Time','Link Issue','Not Interested','Wrong Contact','Escalate'
];

function InfoCard({ icon: Icon, label, value, highlight, accent, className = '' }) {
  return (
    <div className={`glass-surface p-4 group hover:bg-white/[0.02] transition-all duration-200 ${highlight ? 'border-accent/20 glass-surface-accent' : ''} ${className}`}>
      <div className="flex items-center gap-2 mb-2">
        {Icon && <Icon size={13} className={accent ? 'text-accent-light' : 'text-white/25'} strokeWidth={1.5} />}
        <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.1em]">{label}</span>
      </div>
      <div className={`text-sm font-semibold leading-relaxed ${highlight ? 'text-accent-light' : 'text-white/85'}`}>
        {value || '—'}
      </div>
    </div>
  );
}

export default function CaseDrawer({ caseItem, onClose, onUpdated }) {
  const [activeTab, setActiveTab] = useState('summary');
  const [showLog, setShowLog] = useState(false);
  const [selectedOutcome, setSelectedOutcome] = useState('');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState('');

  if (!caseItem) return null;

  async function handleUpdate() {
    if (!selectedOutcome) return;
    setSaving(true);
    try { await api.applyOutcome(caseItem._id, selectedOutcome, note); onUpdated(); onClose(); }
    finally { setSaving(false); }
  }

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(''), 2000);
  };

  const fmt = d => d ? new Date(d).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }) : '—';

  const maxSlaHours = 24;
  const slaLeft = Math.max(0, caseItem.slaLeftHours || 0);
  const progressPct = Math.min(100, Math.max(0, (slaLeft / maxSlaHours) * 100));
  const pbColor = slaLeft < 6 ? 'from-red-500 to-red-600' : slaLeft < 18 ? 'from-amber-500 to-orange-500' : 'from-emerald-400 to-teal-500';

  const proofMap = {
    'Pending': 'Calendly confirmation or screenshot',
    'Submitted': 'Awaiting verification',
    'Verified': 'Proof verified ✓',
    'Missing': 'Not provided — required'
  };

  const messages = {
    whatsapp: `Hi ${caseItem.candidate},\n\nThis is regarding your ${caseItem.round} interview with ${caseItem.company}. Please choose a convenient slot using this link:\n${caseItem.calendlyLink}\n\nThis link is valid for the next ${slaLeft}h. Let me know if you need any help.`,
    emailSubject: `Schedule your ${caseItem.round} interview with ${caseItem.company}`,
    emailBody: `Hi ${caseItem.candidate},\n\nPlease schedule your ${caseItem.round} interview with ${caseItem.company}. Use this link to choose your preferred slot:\n${caseItem.calendlyLink}\n\nThe link is valid for the next ${slaLeft}h.`,
    callScript: `Hi ${caseItem.candidate}, this is from ${caseItem.company}. I'm calling regarding your ${caseItem.round} interview. Please use this link to pick a slot:\n${caseItem.calendlyLink}\nCan I help you with anything?`,
    escalation: `Hi ${caseItem.company},\n\nWe have not received a response from ${caseItem.candidate} for the ${caseItem.round} interview.\nSLA is at risk. Please help nudge or share availability.\nCorrect link shared: ${caseItem.calendlyLink}`
  };

  const msgChannels = [
    { id: 'wa', icon: MessageCircle, label: 'WhatsApp', color: 'text-emerald-400', text: messages.whatsapp },
    { id: 'email', icon: Mail, label: 'Email', color: 'text-blue-400', text: messages.emailSubject + '\n\n' + messages.emailBody, subject: messages.emailSubject, body: messages.emailBody },
    { id: 'call', icon: Phone, label: 'Call Script', color: 'text-purple-400', text: messages.callScript },
    { id: 'esc', icon: Building, label: 'Company Escalation', color: 'text-amber-400', text: messages.escalation },
  ];

  return (
    <>
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 animate-fade-in" onClick={onClose} />
      <div className="fixed top-0 right-0 bottom-0 w-full sm:w-[620px] sm:max-w-[100vw] bg-navy border-l border-white/[0.06] z-50 flex flex-col animate-slide-in">
        
        {/* Header */}
        <div className="px-4 sm:px-7 pt-5 sm:pt-7 pb-4 sm:pb-5 border-b border-white/[0.04] bg-navy-50/50 backdrop-blur-xl relative overflow-hidden">
          {/* Ambient glow */}
          <div className={`absolute top-0 right-0 w-60 h-60 bg-gradient-to-br ${pbColor} opacity-[0.03] blur-[80px] pointer-events-none`} />
          
          <div className="flex justify-between items-start mb-5 sm:mb-7 relative">
            <div>
              <div className="flex items-center gap-3 mb-1.5">
                <FileText size={18} className="text-accent-light" strokeWidth={1.5} />
                <h2 className="text-base sm:text-lg font-extrabold text-white tracking-tight">Scheduling Case File</h2>
              </div>
              <p className="text-xs text-white/25 font-medium hidden sm:block">Complete view with all decision-critical details</p>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1.5 rounded-lg bg-accent/[0.08] border border-accent/20 text-accent-light text-xs font-mono font-bold">
                #{caseItem.requestId}
              </span>
              <button onClick={onClose} className="w-8 h-8 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] flex items-center justify-center text-white/30 hover:text-white transition-all">
                <X size={15} />
              </button>
            </div>
          </div>

          {/* Quick info row */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-5 relative">
            {[
              { label: 'Candidate', value: caseItem.candidate },
              { label: 'Company', value: caseItem.company },
              { label: 'Round', value: caseItem.round },
              { label: 'Owner', value: caseItem.owner },
            ].map(f => (
              <div key={f.label}>
                <div className="text-[9px] font-bold text-white/25 uppercase tracking-[0.14em] mb-1">{f.label}</div>
                <div className="text-sm font-bold text-white truncate" title={f.value}>{f.value}</div>
              </div>
            ))}
            <div>
              <div className="text-[9px] font-bold text-white/25 uppercase tracking-[0.14em] mb-1">Risk</div>
              <RiskBadge risk={caseItem.slaRisk} />
            </div>
          </div>

          {/* SLA Progress */}
          <div className="mt-6">
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider mb-2">
              <span className="text-white/25">SLA Countdown</span>
              <span className="text-white/70 font-mono tabular-nums">{slaLeft}h remaining</span>
            </div>
            <div className="h-1.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
              <div className={`h-full rounded-full bg-gradient-to-r ${pbColor} transition-all duration-700`} style={{ width: `${progressPct}%` }} />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex px-4 sm:px-7 border-b border-white/[0.04] bg-navy-50/30">
          {[
            { id: 'summary', label: 'Case Summary', icon: Clipboard },
            { id: 'messages', label: 'Messages', icon: Sparkles },
          ].map(tab => (
            <button
              key={tab.id}
              className={`flex items-center gap-2 px-3 sm:px-5 py-3 sm:py-3.5 text-[11px] sm:text-xs font-bold border-b-2 transition-all duration-200 ${
                activeTab === tab.id
                  ? 'border-accent text-accent-light'
                  : 'border-transparent text-white/30 hover:text-white/60'
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              <tab.icon size={13} /> {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-7">
          {activeTab === 'summary' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <InfoCard icon={Shield} label="Current Status" value={caseItem.currentStatus} />
              <InfoCard icon={Target} label="Intent" value="Medium" />
              <InfoCard icon={CheckCircle2} label="Next Best Action" value={caseItem.nextBestAction} highlight accent className="sm:col-span-2" />
              <InfoCard icon={Clock} label="Next Action Time" value={fmt(caseItem.scheduledAt || new Date(Date.now() + 2*60*60*1000))} />
              <InfoCard icon={AlertOctagon} label="Exception Flag" value={caseItem.exceptionFlag ? 'Yes — flagged' : 'No'} />
              <InfoCard icon={FileText} label="Proof Required" value={proofMap[caseItem.proofStatus] || 'Screenshot or confirmation'} />
              <InfoCard icon={Clipboard} label="Final Reason Code" value={caseItem.finalReasonCode || 'Pending'} />
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-white/40 font-medium mb-1">
                <Sparkles size={14} className="text-accent-light" />
                Auto-generated from live case data — zero rewriting
              </div>
              
              {msgChannels.map(ch => (
                <div key={ch.id} className="glass-surface p-3 sm:p-5 group hover:border-white/[0.1] transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`flex items-center gap-2.5 font-bold text-sm ${ch.color}`}>
                      <ch.icon size={16} />
                      {ch.label}
                    </div>
                    <button
                      onClick={() => handleCopy(ch.text, ch.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-accent/20 text-white/40 hover:text-accent-light text-[11px] font-bold transition-all duration-200"
                    >
                      {copied === ch.id ? <><Check size={12} className="text-emerald-400" /> Copied!</> : <><Copy size={12} /> Copy</>}
                    </button>
                  </div>
                  {ch.subject && (
                    <div className="text-[10px] font-bold text-white/20 uppercase tracking-wider mb-1.5">Subject</div>
                  )}
                  {ch.subject && (
                    <div className="text-xs text-white/50 mb-3 pb-3 border-b border-white/[0.04]">{ch.subject}</div>
                  )}
                  <div className="p-3 sm:p-4 bg-black/20 rounded-lg text-[12px] sm:text-[13px] text-white/70 whitespace-pre-wrap font-mono leading-relaxed border border-white/[0.03] break-words">
                    {ch.subject ? ch.body : ch.text}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Timestamps & Log */}
        <div className="px-4 sm:px-7 py-3 sm:py-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-t border-white/[0.04] bg-navy-50/30">
          <div className="flex items-center gap-3 sm:gap-5 text-[10px] text-white/25 font-medium flex-wrap">
            <span className="flex items-center gap-1.5"><Calendar size={11} /> Created: {fmt(caseItem.addedOn)}</span>
            <span className="flex items-center gap-1.5"><History size={11} /> Updated: {fmt(caseItem.lastActionAt)}</span>
          </div>
          <button onClick={() => setShowLog(!showLog)} className="text-[11px] font-bold text-accent-light/60 hover:text-accent-light flex items-center gap-1.5 transition-colors">
            <History size={12} /> Activity Log
          </button>
        </div>

        {/* Action Footer */}
        <div className="px-4 sm:px-7 py-4 sm:py-5 border-t border-white/[0.04] flex gap-3 items-center bg-navy-50/50">
          <select className="input-glass flex-1" value={selectedOutcome} onChange={e => setSelectedOutcome(e.target.value)}>
            <option value="">Select outcome…</option>
            {OUTCOMES.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
          <button className="btn-glow min-w-[100px] sm:min-w-[120px] text-sm" onClick={handleUpdate} disabled={!selectedOutcome || saving}>
            {saving ? 'Saving…' : 'Update Case'}
          </button>
        </div>
      </div>

      {/* Activity Log Modal */}
      {showLog && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowLog(false)} />
          <div className="bg-navy glass-card border-white/[0.08] w-full max-w-lg rounded-2xl relative z-10 animate-fade-in flex flex-col max-h-[80vh]">
            <div className="flex items-center justify-between px-7 py-5 border-b border-white/[0.06]">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-accent/10 flex items-center justify-center">
                  <History size={14} className="text-accent-light" />
                </div>
                Activity Log
              </h3>
              <button onClick={() => setShowLog(false)} className="w-7 h-7 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] flex items-center justify-center text-white/30 hover:text-white transition-all"><X size={14} /></button>
            </div>
            <div className="p-7 overflow-y-auto flex-1">
              {(caseItem.auditTrail || []).length === 0 ? (
                <div className="text-sm text-white/25 text-center py-12 font-medium">No actions recorded yet.</div>
              ) : (
                <div className="space-y-1">
                  {(caseItem.auditTrail || []).map((e, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_8px_rgba(99,102,241,0.3)]" />
                        {i !== caseItem.auditTrail.length - 1 && <div className="w-px flex-1 bg-white/[0.06] my-1" />}
                      </div>
                      <div className="pb-6">
                        <div className="text-sm font-semibold text-white/85">{e.action}</div>
                        <div className="text-[11px] text-white/25 mt-1 font-medium">by {e.by} · {fmt(e.at)}</div>
                        {e.note && <div className="mt-2.5 text-sm text-white/50 bg-white/[0.03] p-3.5 rounded-lg border border-white/[0.04]">{e.note}</div>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
