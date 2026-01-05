import React, { createContext, useContext, useEffect, useState } from "react";
import * as authApi from "../api/auth";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [admin, setAdmin] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("admin"));
    } catch {
      return null;
    }
  });
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user'));
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    token
      ? localStorage.setItem("token", token)
      : localStorage.removeItem("token");
  }, [token]);

  useEffect(() => {
    admin
      ? localStorage.setItem("admin", JSON.stringify(admin))
      : localStorage.removeItem("admin");
  }, [admin]);

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user)); else localStorage.removeItem('user');
  }, [user]);

  // 🔐 ADMIN LOGIN
  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await authApi.login({ email, password });
      setToken(res.token);
      setAdmin(res.admin);
      setUser(res.admin || res.user || null);
      return res;
    } finally {
      setLoading(false);
    }
  };

  // 🆕 ADMIN SIGNUP
  const register = async (payload) => {
    setLoading(true);
    try {
      const res = await authApi.register(payload);
      setToken(res.token);
      setAdmin(res.admin);
      setUser(res.admin || res.user || null);
      return res;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setAdmin(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        admin,
        user,
        login,
        register,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
