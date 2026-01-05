import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL;

if (!API_BASE) {
  throw new Error("VITE_API_URL is not defined. Set it in your .env file as VITE_API_URL");
}

const base = API_BASE.replace(/\/$/, "");
// backend mounts routes under /api; keep paths in this file starting with "/api" so callers
// set VITE_API_URL to the host (e.g. https://callsync-back.onrender.com)
const api = axios.create({
  baseURL: base,
});

function formatError(err) {
  const message = err?.response?.data?.message || err?.response?.data?.error || err.message || "Request failed";
  return new Error(message);
}

const authHeader = (token) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export const createEmployee = async (payload, token) => {
  try {
    const { data } = await api.post("/api/admin/employees", payload, authHeader(token));
    return data;
  } catch (err) {
    throw formatError(err);
  }
};

export const uploadEmployeeDocuments = async (id, formData, token) => {
  try {
    // Let axios set multipart Content-Type (boundary) automatically
    const { data } = await api.post(`/api/admin/employees/${id}/documents`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return data;
  } catch (err) {
    throw formatError(err);
  }
};

export const completeRegistration = async (id, payload, token) => {
  try {
    const { data } = await api.patch(`/api/admin/employees/${id}/complete-registration`, payload, authHeader(token));
    return data;
  } catch (err) {
    throw formatError(err);
  }
};
// The backend does NOT implement GET /api/admin/employees or DELETE /api/admin/employees/:id
// Keep helper stubs that surface clear errors so callers know these endpoints are missing.
// GET list of employees (may 404 if backend hasn't implemented it)
// Fetch employees with optional query params: { q, sort, order, page, limit }
// GET list of employees (may 404 if backend hasn't implemented it)
export const fetchEmployees = async (token) => {
  try {
    const { data } = await api.get(`/api/admin/employees`, authHeader(token));
    return data;
  } catch (err) {
    throw formatError(err);
  }
};

// GET single employee by id
export const fetchEmployeeById = async (id, token) => {
  try {
    const { data } = await api.get(`/api/admin/employees/${id}`, authHeader(token));
    return data;
  } catch (err) {
    throw formatError(err);
  }
};

// DELETE is not supported by backend; keep a stub that surfaces the absence clearly
export const deleteEmployee = async () => {
  throw new Error("DELETE /api/admin/employees/:id is not implemented on the backend.");
};

export const listEmployees = async (token) => {
  // wrapper for backward compat; returns the employees array or throws if backend missing
  const data = await fetchEmployees(token);
  return data?.employees || data;
};

export default { createEmployee, uploadEmployeeDocuments, completeRegistration, fetchEmployees, fetchEmployeeById, listEmployees };
 
