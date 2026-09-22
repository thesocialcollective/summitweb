import { createContext, useState, useEffect, useCallback } from 'react';
import { CLIENT_CONFIGS } from '../config/clientMachines';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  // Restore session from sessionStorage on mount
  useEffect(() => {
    const stored = sessionStorage.getItem('summit_auth');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        sessionStorage.removeItem('summit_auth');
      }
    }
  }, []);

  // Credentials are validated server-side by api/login.js (PORTAL_USERS env
  // var). The client config here only supplies display data for known accounts.
  const login = useCallback(async (email, password) => {
    const config = CLIENT_CONFIGS[email];
    if (!config) return { success: false, error: 'Invalid email or password.' };

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (res.status === 401) return { success: false, error: 'Invalid email or password.' };
      if (!res.ok) return { success: false, error: 'Sign-in is temporarily unavailable.' };
    } catch {
      // Vite's dev server has no /api routes. Allow known accounts through in
      // local development only — production always validates server-side.
      if (!import.meta.env.DEV) {
        return { success: false, error: 'Sign-in is temporarily unavailable.' };
      }
    }

    const userData = {
      email,
      clientName: config.name,
      loginTime: new Date().toISOString(),
    };
    sessionStorage.setItem('summit_auth', JSON.stringify(userData));
    setUser(userData);
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem('summit_auth');
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}
