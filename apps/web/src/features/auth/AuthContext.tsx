import React, { createContext, useContext, useEffect, useState } from 'react';
import { getStoredTokens, setStoredTokens, clearStoredTokens } from '../../utils/storage';
import { api } from '../../api/client';
import type { User } from '../../types/user';

interface AuthContextValue {
  user: User | null;
  tokens: { accessToken: string; refreshToken: string } | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (payload: { email: string; password: string; displayName?: string }) => Promise<void>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [tokens, setTokens] = useState<AuthContextValue['tokens']>(getStoredTokens());

  useEffect(() => {
    if (tokens && !user) {
      api
        .get('/clients', { headers: { Authorization: `Bearer ${tokens.accessToken}` } })
        .then(() => setUser({ id: 'bootstrap', email: 'bootstrap@local', role: 'owner', displayName: 'Bootstrap User' }))
        .catch(() => setUser(null));
    }
  }, [tokens, user]);

  const signIn = async (email: string, password: string) => {
    const { data } = await api.post('/auth/login', { email, password });
    setTokens(data);
    setStoredTokens(data);
    setUser(data.user);
  };

  const signUp = async (payload: { email: string; password: string; displayName?: string }) => {
    await api.post('/auth/register', payload);
    await signIn(payload.email, payload.password);
  };

  const signOut = () => {
    setUser(null);
    setTokens(null);
    clearStoredTokens();
  };

  return <AuthContext.Provider value={{ user, tokens, signIn, signUp, signOut }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('AuthContext missing');
  return ctx;
};
