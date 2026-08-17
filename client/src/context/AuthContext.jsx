import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { DEMO_USERS } from '../utils/constants';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('athletex_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [roleProfile, setRoleProfile] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('athletex_token') || null);
  const [loading, setLoading] = useState(true);

  // Fetch full user profile on initial load
  useEffect(() => {
    const loadCurrentUser = async () => {
      const storedToken = localStorage.getItem('athletex_token');
      if (storedToken) {
        try {
          const res = await api.get('/auth/me');
          if (res.data.success) {
            setUser(res.data.data.user);
            setRoleProfile(res.data.data.roleProfile);
            localStorage.setItem('athletex_user', JSON.stringify(res.data.data.user));
          }
        } catch (err) {
          console.warn('Session verification failed, logging out:', err.message);
          logout();
        }
      }
      setLoading(false);
    };

    loadCurrentUser();
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      if (res.data.success) {
        const userData = res.data.data;
        setUser(userData);
        setToken(userData.token);
        localStorage.setItem('athletex_token', userData.token);
        localStorage.setItem('athletex_user', JSON.stringify(userData));

        // Fetch complete profile
        const meRes = await api.get('/auth/me');
        if (meRes.data.success) {
          setRoleProfile(meRes.data.data.roleProfile);
        }
        return { success: true, user: userData };
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Please verify your credentials.';
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  const quickDemoLogin = async (roleKey) => {
    const creds = DEMO_USERS[roleKey];
    if (!creds) return { success: false, message: 'Invalid demo role' };
    return await login(creds.email, creds.password);
  };

  const register = async (formData) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/register', formData);
      if (res.data.success) {
        const userData = res.data.data;
        setUser(userData);
        setToken(userData.token);
        localStorage.setItem('athletex_token', userData.token);
        localStorage.setItem('athletex_user', JSON.stringify(userData));

        const meRes = await api.get('/auth/me');
        if (meRes.data.success) {
          setRoleProfile(meRes.data.data.roleProfile);
        }
        return { success: true, user: userData };
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed. Please check your details.';
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setRoleProfile(null);
    setToken(null);
    localStorage.removeItem('athletex_token');
    localStorage.removeItem('athletex_user');
  };

  const reloadUser = async () => {
    try {
      const meRes = await api.get('/auth/me');
      if (meRes.data.success) {
        setUser(meRes.data.data.user);
        setRoleProfile(meRes.data.data.roleProfile);
        localStorage.setItem('athletex_user', JSON.stringify(meRes.data.data.user));
      }
    } catch (err) {
      console.warn('Error reloading user data:', err.message);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        roleProfile,
        token,
        loading,
        login,
        register,
        logout,
        quickDemoLogin,
        reloadUser,
        isAuthenticated: !!user && !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
