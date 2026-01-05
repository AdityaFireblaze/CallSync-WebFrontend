const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

function getHeaders(json = false) {
  const headers = {};
  if (json) headers['Content-Type'] = 'application/json';
  try {
    const token = localStorage.getItem('token');
    if (token) headers['Authorization'] = `Bearer ${token}`;
  } catch (e) {
    console.log(e);
  }
  return headers;
}

export async function listUsers() {
  const res = await fetch(`${BASE}/api/users`, { headers: getHeaders() });
  if (!res.ok) throw new Error('Failed to fetch users');
  return res.json();
}

export async function createUser(payload) {
  const res = await fetch(`${BASE}/api/users`, {
    method: 'POST',
    headers: getHeaders(true),
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Create user failed');
  return res.json();
}

export async function updateUser(id, payload) {
  const res = await fetch(`${BASE}/api/users/${id}`, {
    method: 'PUT',
    headers: getHeaders(true),
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error('Update user failed');
  return res.json();
}

export async function deleteUser(id) {
  const res = await fetch(`${BASE}/api/users/${id}`, { method: 'DELETE', headers: getHeaders() });
  if (!res.ok) throw new Error('Delete user failed');
  return res.json();
}
