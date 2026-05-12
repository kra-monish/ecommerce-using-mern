import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../api/client';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('mh_user') || 'null'));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('mh_token');
    if (!token) return;
    if (token.startsWith('demo-')) return;
    api.get('/auth/me').then(({ data }) => setUser(data.user)).catch(() => logout());
  }, []);

  const persist = ({ user: nextUser, token }) => {
    localStorage.setItem('mh_token', token);
    localStorage.setItem('mh_user', JSON.stringify(nextUser));
    setUser(nextUser);
  };

  const login = async (payload) => {
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', payload);
      persist(data);
      return data.user;
    } catch (error) {
      if (error.code !== 'ERR_NETWORK') throw error;
      const demoUser = {
        _id: `demo-${Date.now()}`,
        name: payload.email?.split('@')[0] || 'Monish Customer',
        email: payload.email,
        phone: '',
        role: payload.email === 'admin@monishhandloom.com' ? 'admin' : 'user',
        addresses: [],
        wishlist: [],
        isDemo: true
      };
      persist({ user: demoUser, token: `demo-${Date.now()}` });
      return demoUser;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (payload) => {
    setLoading(true);
    try {
      const { data } = await api.post('/auth/signup', payload);
      persist(data);
      return data.user;
    } catch (error) {
      if (error.code !== 'ERR_NETWORK') throw error;
      const demoUser = {
        _id: `demo-${Date.now()}`,
        name: payload.name || 'Monish Customer',
        email: payload.email,
        phone: payload.phone,
        role: 'user',
        addresses: [],
        wishlist: [],
        isDemo: true
      };
      persist({ user: demoUser, token: `demo-${Date.now()}` });
      return demoUser;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('mh_token');
    localStorage.removeItem('mh_user');
    setUser(null);
  };

  const value = useMemo(() => ({ user, loading, login, signup, logout, setUser }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
