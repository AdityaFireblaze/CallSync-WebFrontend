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

export async function listCallNoteTemplates() {
  const res = await fetch(`${BASE}/api/call-note-templates`, { headers: getHeaders() });
  if (!res.ok) throw new Error('Failed to fetch call note templates');
  return res.json();
}

export async function createCallNoteTemplate(payload) {
  const res = await fetch(`${BASE}/api/call-note-templates`, {
    method: 'POST',
    headers: getHeaders(true),
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Create failed');
  return res.json();
}

export async function updateCallNoteTemplate(id, payload) {
  const res = await fetch(`${BASE}/api/call-note-templates/${id}`, {
    method: 'PUT',
    headers: getHeaders(true),
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Update failed');
  return res.json();
}

export async function deleteCallNoteTemplate(id) {
  const res = await fetch(`${BASE}/api/call-note-templates/${id}`, { method: 'DELETE', headers: getHeaders() });
  if (!res.ok) throw new Error('Delete failed');
  return res.json();
}
