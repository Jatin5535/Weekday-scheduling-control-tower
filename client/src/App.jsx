import { useEffect, useMemo, useState } from 'react';
import { Menu } from 'lucide-react';
import { api } from './api.js';
import RoleSelector from './components/RoleSelector.jsx';
import Sidebar from './components/Sidebar.jsx';
import Topbar from './components/Topbar.jsx';
import Dashboard from './components/Dashboard.jsx';
import CaseTable from './components/CaseTable.jsx';
import CaseDrawer from './components/CaseDrawer.jsx';
import InputForm from './components/InputForm.jsx';
import Templates from './components/Templates.jsx';
import CompanyScore from './components/CompanyScore.jsx';

const PANEL_TITLES = { master: 'All Cases', ram: "Ram's Queue", shyam: "Shyam's Queue", exceptions: 'Exception Queue' };

export default function App() {
  const [role, setRole] = useState(() => localStorage.getItem('sct_role') || null);
  const [active, setActive] = useState('dashboard');
  const [dashboard, setDashboard] = useState(null);
  const [cases, setCases] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [drawerCase, setDrawerCase] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function selectRole(r) {
    setRole(r);
    localStorage.setItem('sct_role', r);
    if (r === 'Ram') setActive('ram');
    else if (r === 'Shyam') setActive('shyam');
    else setActive('dashboard');
  }

  function switchRole() { setRole(null); localStorage.removeItem('sct_role'); }

  function handleTab(id) {
    setActive(id);
    setSidebarOpen(false); // close sidebar on mobile after navigation
  }

  async function refresh() {
    setLoading(true);
    try {
      const q = search ? `?search=${encodeURIComponent(search)}` : '';
      const [s, c] = await Promise.all([api.dashboard(), api.cases(q)]);
      setDashboard(s); setCases(c);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }

  useEffect(() => { if (role) refresh(); }, [role]);

  const visibleCases = useMemo(() => {
    let filtered = cases;
    if (active === 'ram') filtered = cases.filter(c => c.owner === 'Ram');
    else if (active === 'shyam') filtered = cases.filter(c => c.owner === 'Shyam');
    else if (active === 'exceptions') filtered = cases.filter(c => c.exceptionFlag || ['Red','Black'].includes(c.slaRisk));
    
    const riskWeight = { 'Black': 4, 'Red': 3, 'Amber': 2, 'Green': 1, 'Closed': 0 };
    return [...filtered].sort((a, b) => (riskWeight[b.slaRisk] || 0) - (riskWeight[a.slaRisk] || 0));
  }, [active, cases]);

  const urgentCases = useMemo(() => cases.filter(c => ['Red','Black'].includes(c.slaRisk)).slice(0, 10), [cases]);
  const exceptionCount = useMemo(() => cases.filter(c => c.exceptionFlag || ['Red','Black'].includes(c.slaRisk)).length, [cases]);

  async function handleOutcome(id, outcome) {
    await api.applyOutcome(id, outcome, 'Updated from control tower');
    await refresh();
  }

  if (!role) return <RoleSelector onSelect={selectRole} />;

  return (
    <div className="flex min-h-screen bg-navy relative">
      {/* Global mesh gradient */}
      <div className="fixed inset-0 bg-mesh-gradient pointer-events-none z-0" />

      {/* Mobile hamburger */}
      <button
        onClick={() => setSidebarOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 rounded-xl bg-navy-50/90 backdrop-blur-xl border border-white/[0.08] flex items-center justify-center text-white/60 hover:text-white shadow-lg"
      >
        <Menu size={18} />
      </button>
      
      {/* Sidebar overlay on mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <Sidebar
        active={active}
        role={role}
        onTab={handleTab}
        onSwitchRole={switchRole}
        exceptionCount={exceptionCount}
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0 relative z-[1]">
        <Topbar active={active} search={search} onSearch={setSearch} onRefresh={refresh} loading={loading} />
        <main className="flex-1 p-4 sm:p-5 lg:p-7 overflow-x-hidden">
          {active === 'dashboard' && <Dashboard dashboard={dashboard} urgentCases={urgentCases} onCaseClick={setDrawerCase} />}
          {['master','ram','shyam','exceptions'].includes(active) && (
            <div className="glass-card overflow-hidden animate-fade-in">
              <div className="flex items-center gap-3 sm:gap-4 px-4 sm:px-6 py-4 sm:py-5 border-b border-white/[0.04]">
                <div className="flex-1 min-w-0">
                  <h2 className="text-sm font-extrabold text-white tracking-tight">{PANEL_TITLES[active]}</h2>
                  <p className="text-[10px] text-white/20 mt-0.5 font-medium hidden sm:block">Sorted by SLA urgency · Black → Red → Amber → Green</p>
                </div>
                <span className="text-[11px] font-bold text-white/20 bg-white/[0.04] px-3 py-1.5 rounded-lg flex-shrink-0">{visibleCases.length} cases</span>
              </div>
              {loading ? (
                <div className="flex flex-col items-center justify-center gap-3 py-20 text-white/25">
                  <div className="w-8 h-8 border-2 border-white/[0.06] border-t-accent rounded-full animate-spin" />
                  <span className="text-xs font-medium">Syncing cases…</span>
                </div>
              ) : <CaseTable cases={visibleCases} onRowClick={setDrawerCase} onOutcome={handleOutcome} />}
            </div>
          )}
          {active === 'input' && <InputForm onCreated={refresh} />}
          {active === 'templates' && <Templates />}
          {active === 'company_score' && <CompanyScore />}
        </main>
      </div>
      {drawerCase && <CaseDrawer caseItem={drawerCase} onClose={() => setDrawerCase(null)} onUpdated={refresh} />}
    </div>
  );
}
