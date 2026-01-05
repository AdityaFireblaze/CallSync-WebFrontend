const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

function getHeaders(json = false) {
  const headers = {};
  if (json) headers['Content-Type'] = 'application/json';
  try {
    const token = localStorage.getItem('token');
    if (token) headers['Authorization'] = `Bearer ${token}`;
  } catch (e) {}
  return headers;
}

export async function listExcludedNumbers() {
  const res = await fetch(`${BASE}/api/excluded-numbers`, { headers: getHeaders() });
  if (!res.ok) throw new Error('Failed to fetch excluded numbers');
  return res.json();
}

export async function createExcludedNumber(payload) {
  const res = await fetch(`${BASE}/api/excluded-numbers`, {
    method: 'POST',
    headers: getHeaders(true),
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Create failed');
  return res.json();
}

export async function deleteExcludedNumber(id) {
  const res = await fetch(`${BASE}/api/excluded-numbers/${id}`, { method: 'DELETE', headers: getHeaders() });
  if (!res.ok) throw new Error('Delete failed');
  return res.json();
}
