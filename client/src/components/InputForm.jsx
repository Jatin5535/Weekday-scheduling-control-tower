import { useState } from 'react';
import { api } from '../api.js';

const FIELDS = [
  { key: 'company', label: 'Company' },
  { key: 'interviewer', label: 'Interviewer' },
  { key: 'interviewerEmail', label: 'Interviewer Email', type: 'email' },
  { key: 'candidate', label: 'Candidate Name', required: true },
  { key: 'candidateEmail', label: 'Candidate Email', type: 'email', required: true },
  { key: 'candidatePhone', label: 'Candidate Phone', required: true },
  { key: 'round', label: 'Round' },
  { key: 'addedOn', label: 'Added On', type: 'datetime-local' },
];

export default function InputForm({ onCreated }) {
  const [form, setForm] = useState({
    company: 'Google', interviewer: 'Sundar Pichai', interviewerEmail: 'sundar@google.com',
    candidate: '', candidateEmail: '', candidatePhone: '',
    schedulingMethod: 'Round1: <calendly_link>\nRound2: <calendly_link>',
    round: 'Round1', addedOn: new Date().toISOString().slice(0, 16),
  });
  const [saving, setSaving] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await api.createCase(form);
      onCreated();
      setForm(p => ({ ...p, candidate: '', candidateEmail: '', candidatePhone: '' }));
    } finally { setSaving(false); }
  }

  return (
    <div className="glass-card p-5 sm:p-8 max-w-[820px] animate-fade-in">
      <h2 className="text-lg sm:text-xl font-extrabold text-white mb-1">New Scheduling Request</h2>
      <p className="text-sm text-white/30 mb-5 sm:mb-7">Fill in candidate details to create a new case.</p>
      <form onSubmit={submit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mb-6">
          {FIELDS.map(f => (
            <div key={f.key}>
              <label className="block text-[11px] font-bold text-white/30 uppercase tracking-wider mb-2">
                {f.label}{f.required && ' *'}
              </label>
              <input
                className="input-glass"
                type={f.type || 'text'}
                value={form[f.key]}
                onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                required={f.required}
              />
            </div>
          ))}
          <div className="col-span-2">
            <label className="block text-[11px] font-bold text-white/30 uppercase tracking-wider mb-2">Scheduling Method</label>
            <textarea
              className="input-glass min-h-[80px] resize-y"
              value={form.schedulingMethod}
              onChange={e => setForm(p => ({ ...p, schedulingMethod: e.target.value }))}
            />
          </div>
        </div>
        <button className="btn-glow" type="submit" disabled={saving}>
          {saving ? 'Creating…' : '+ Create Request'}
        </button>
      </form>
    </div>
  );
}
