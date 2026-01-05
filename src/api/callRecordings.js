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

export async function listCallRecordings() {
  const res = await fetch(`${BASE}/api/call-recordings`, { headers: getHeaders() });
  if (!res.ok) throw new Error('Failed to fetch call recordings');
  return res.json();
}

export async function uploadCallRecording(formData) {
  const res = await fetch(`${BASE}/api/call-recordings`, {
    method: 'POST',
    headers: getHeaders(),
    body: formData,
  });
  if (!res.ok) throw new Error('Upload failed');
  return res.json();
}

export async function deleteCallRecording(id) {
  const res = await fetch(`${BASE}/api/call-recordings/${id}`, { method: 'DELETE', headers: getHeaders() });
  if (!res.ok) throw new Error('Delete failed');
  return res.json();
}
