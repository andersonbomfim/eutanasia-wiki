import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

async function api(path, opts = {}) {
  const res = await fetch(path, {
    credentials: 'include',
    headers: opts.body instanceof FormData ? undefined : { 'Content-Type': 'application/json' },
    ...opts
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || 'request_failed');
    err.data = data;
    throw err;
  }
  return data;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    try {
      const data = await api('/api/auth/me');
      setUser(data.user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const value = useMemo(() => ({
    user,
    loading,
    refresh,
    async register(payload) {
      const data = await api('/api/auth/register', { method: 'POST', body: JSON.stringify(payload) });
      setUser(data.user);
      return data.user;
    },
    async login(payload) {
      const data = await api('/api/auth/login', { method: 'POST', body: JSON.stringify(payload) });
      setUser(data.user);
      return data.user;
    },
    async requestEmailCode() {
      await api('/api/auth/request-email-code', { method: 'POST' });
      return true;
    },
    async verifyEmail(code) {
      const data = await api('/api/auth/verify-email', { method: 'POST', body: JSON.stringify({ code }) });
      if (data.user) setUser(data.user);
      return data;
    },
    async logout() {
      await api('/api/auth/logout', { method: 'POST' });
      setUser(null);
    },
    async forgotPassword(email) {
      await api('/api/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) });
      return true;
    },
    async resetPassword(payload) {
      await api('/api/auth/reset-password', { method: 'POST', body: JSON.stringify(payload) });
      return true;
    },
    async updateAccount({ name, avatarFile }) {
      const form = new FormData();
      if (name != null) form.append('name', name);
      if (avatarFile) form.append('avatar', avatarFile);
      const res = await fetch('/api/account', { method: 'PUT', credentials: 'include', body: form });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const err = new Error(data.error || 'request_failed');
        err.data = data;
        throw err;
      }
      setUser(data.user);
      return data.user;
    }
  }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
