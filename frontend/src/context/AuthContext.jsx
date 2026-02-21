/**
 * Auth context: user, login, logout, loading; JWT persisted in localStorage.
 */
import { createContext, useState, useEffect, useCallback } from 'react';
import axiosInstance from '../api/axiosInstance.js';

export const AuthContext = createContext(null);

const tokenKey = 'token';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(() => {
    localStorage.removeItem(tokenKey);
    setUser(null);
  }, []);

  const register = useCallback(async (email, password, fullName, phone) => {
    const { data } = await axiosInstance.post('/auth/register', { email, password, full_name: fullName, phone });
    if (data.success) return data;
    throw new Error(data.message || 'Registration failed');
  }, []);

  const login = useCallback(async (email, password) => {
    const { data } = await axiosInstance.post('/auth/login', { email, password });
    if (data.success && data.token) {
      localStorage.setItem(tokenKey, data.token);
      if (data.user) setUser(data.user);
      return data;
    }
    throw new Error(data.message || 'Login failed');
  }, []);

  useEffect(() => {
    const token = localStorage.getItem(tokenKey);
    if (!token) {
      setLoading(false);
      return;
    }

    axiosInstance
      .get('/auth/me')
      .then((res) => {
        if (res.data.success) setUser(res.data.user);
      })
      .catch(() => logout())
      .finally(() => setLoading(false));
  }, [logout]);

  const value = {
    user,
    isAuthenticated: !!user,
    role: user?.role || null,
    loading,
    register,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
