import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL;

if (!API_BASE) {
  throw new Error("VITE_API_URL is not defined. Set it in your .env file as VITE_API_URL");
}

const api = axios.create({
  baseURL: API_BASE,
});

function formatError(err) {
  const message = err?.response?.data?.message || err?.response?.data?.error || err.message || "Request failed";
  return new Error(message);
}

export const register = async (payload) => {
  try {
    const { data } = await api.post("/api/admin/auth/signup", payload);
    if (data && data.success) return { token: data.token, admin: data.admin };
    throw new Error(data?.message || "Signup failed");
  } catch (err) {
    throw formatError(err);
  }
};

export const login = async (payload) => {
  try {
    const { data } = await api.post("/api/admin/auth/login", payload);
    if (data && data.success) return { token: data.token, admin: data.admin };
    throw new Error(data?.message || "Login failed");
  } catch (err) {
    throw formatError(err);
  }
};

export default { register, login };

