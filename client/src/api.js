const API_BASE = import.meta.env.VITE_API_BASE || (import.meta.env.PROD ? '/api' : 'http://localhost:5000/api');

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || 'Request failed');
  }

  return res.json();
}

export const api = {
  dashboard: () => request('/dashboard'),
  cases: (query = '') => request(`/cases${query}`),
  createCase: (payload) => request('/cases', { method: 'POST', body: JSON.stringify(payload) }),
  updateCase: (id, patch) => request(`/cases/${id}`, { method: 'PATCH', body: JSON.stringify(patch) }),
  applyOutcome: (id, outcome, note = '') =>
    request(`/cases/${id}/outcome`, { method: 'PATCH', body: JSON.stringify({ outcome, note }) }),
  templates: () => request('/templates')
};
