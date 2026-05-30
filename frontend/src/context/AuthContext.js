// client/src/context/AuthContext.js

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from 'react';

import { authAPI } from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user') || 'null');
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(true);

  const saveUser = (userData) => {
    setUser(userData);

    if (userData) {
      localStorage.setItem('user', JSON.stringify(userData));
    } else {
      localStorage.removeItem('user');
    }
  };

  const fetchMe = useCallback(async () => {
    try {
      const { data } = await authAPI.getMe();

      saveUser(data.data.user);
    } catch (err) {
      saveUser(null);
      localStorage.removeItem('accessToken');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');

    if (token) {
      fetchMe();
    } else {
      saveUser(null);
      setLoading(false);
    }

    const handleLogout = () => {
      saveUser(null);
      localStorage.removeItem('accessToken');
    };

    window.addEventListener('auth:logout', handleLogout);

    return () => {
      window.removeEventListener('auth:logout', handleLogout);
    };
  }, [fetchMe]);

  const login = async (credentials) => {
    const { data } = await authAPI.login(credentials);

    localStorage.setItem('accessToken', data.accessToken);

    saveUser(data.data.user);

    toast.success(
      `Welcome back, ${data.data.user.name.split(' ')[0]}!`
    );

    return data.data.user;
  };

  const register = async (formData) => {
    const { data } = await authAPI.register(formData);

    toast.success(
      data.message ||
        'Registration successful. Wait for admin approval.'
    );

    return data;
  };

  const logout = async () => {
    try {
      await authAPI.logout();
    } catch (err) {}

    saveUser(null);
    localStorage.removeItem('accessToken');

    toast.success('Logged out.');
  };

  const isAdmin = user?.role === 'admin';

  const canBill = ['admin', 'billing', 'receptionist'].includes(
    user?.role
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        isAdmin,
        canBill,
        fetchMe,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return ctx;
};