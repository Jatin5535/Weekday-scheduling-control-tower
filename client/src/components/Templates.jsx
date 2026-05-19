import { useEffect, useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { api } from '../api.js';

export default function Templates() {
  const [templates, setTemplates] = useState([]);
  const [copied, setCopied] = useState(null);

  useEffect(() => { api.templates().then(setTemplates).catch(console.error); }, []);

  function copy(text, type) {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 1500);
  }

  return (
    <div className="animate-fade-in">
      <h2 className="text-lg sm:text-xl font-extrabold text-white mb-1">Templates + SOP</h2>
      <p className="text-sm text-white/30 mb-6">Standard outreach templates. Click to copy.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {templates.map(t => (
          <div key={t.type} className="glass-card p-5 group">
            <div className="text-sm font-bold text-accent-light mb-1">{t.type}</div>
            <div className="text-[10px] font-semibold text-white/20 uppercase tracking-wider mb-3">{t.when}</div>
            <div className="text-sm text-white/50 leading-relaxed bg-white/[0.03] rounded-lg p-3 mb-3">{t.text}</div>
            <button onClick={() => copy(t.text, t.type)} className="btn-glass text-xs flex items-center gap-1.5">
              {copied === t.type ? <><Check size={12} className="text-emerald-400" /> Copied!</> : <><Copy size={12} /> Copy</>}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
