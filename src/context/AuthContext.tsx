import React, { createContext, useContext, useEffect, useState } from 'react';
import { authApi } from '../services/api';
import { SupportedLanguage, UserProfile } from '../types';

interface AuthContextValue {
  user: UserProfile | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (payload: {
    email: string;
    password: string;
    fullName: string;
    preferredLanguage: SupportedLanguage;
  }) => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('jansahayak_token'));
  const [loading, setLoading] = useState<boolean>(Boolean(localStorage.getItem('jansahayak_token')));

  const refreshUser = async () => {
    const stored = localStorage.getItem('jansahayak_token');
    if (!stored) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const { user: fetched } = await authApi.me();
      setUser(fetched);
      setToken(stored);
    } catch {
      localStorage.removeItem('jansahayak_token');
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refreshUser();
  }, []);

  const login = async (email: string, password: string) => {
    const res = await authApi.login({ email, password });
    localStorage.setItem('jansahayak_token', res.token);
    setToken(res.token);
    setUser(res.user);
  };

  const register = async (payload: {
    email: string;
    password: string;
    fullName: string;
    preferredLanguage: SupportedLanguage;
  }) => {
    const res = await authApi.register(payload);
    localStorage.setItem('jansahayak_token', res.token);
    setToken(res.token);
    setUser(res.user);
  };

  const logout = () => {
    localStorage.removeItem('jansahayak_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
