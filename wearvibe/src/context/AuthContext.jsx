/**
 * WearVibe — Auth Context (Supabase Auth + MySQL User Sync)
 */
import { createContext, useContext, useState, useEffect } from 'react';
import supabase, { isSupabaseConfigured } from '../lib/supabase';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('wearvibe_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('wearvibe_orders', JSON.stringify(orders));
  }, [orders]);

  const mapSupabaseUser = async (supaUser) => {
    if (!supaUser) {
      setUser(null);
      return;
    }

    const baseUser = {
      id: supaUser.id,
      email: supaUser.email,
      name:
        supaUser.user_metadata?.full_name ||
        supaUser.user_metadata?.name ||
        supaUser.email?.split('@')[0] ||
        'WearVibe User',
      role: supaUser.user_metadata?.role || 'customer',
      joinedDate: supaUser.created_at,
    };

    try {
      const synced = await api.syncAuth();
      if (synced?.user) {
        setUser({
          ...baseUser,
          name: synced.user.full_name || baseUser.name,
          role: synced.user.role || baseUser.role,
          phone: synced.user.phone || '',
        });
      } else {
        setUser(baseUser);
      }

      const orderRes = await api.getOrders().catch(() => null);
      if (orderRes?.orders) setOrders(orderRes.orders);
    } catch {
      setUser(baseUser);
    }
  };

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      try {
        const saved = localStorage.getItem('wearvibe_user');
        if (saved) setUser(JSON.parse(saved));
      } catch {
        // ignore
      }
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      mapSupabaseUser(data.session?.user || null).finally(() => setLoading(false));
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      mapSupabaseUser(newSession?.user || null);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const login = async (email, password) => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      return data.user;
    }
    const mockUser = {
      id: 'local-user',
      name: email.split('@')[0],
      email,
      role: email.toLowerCase().includes('admin') ? 'admin' : 'customer',
      joinedDate: new Date().toISOString(),
    };
    localStorage.setItem('wearvibe_user', JSON.stringify(mockUser));
    setUser(mockUser);
    return mockUser;
  };

  const register = async (name, email, password) => {
    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { full_name: name } },
      });
      if (error) throw error;
      return data.user;
    }
    const mockUser = {
      id: `local-${Date.now()}`,
      name,
      email,
      role: email.toLowerCase().includes('admin') ? 'admin' : 'customer',
      joinedDate: new Date().toISOString(),
    };
    localStorage.setItem('wearvibe_user', JSON.stringify(mockUser));
    setUser(mockUser);
    return mockUser;
  };

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem('wearvibe_user');
    setUser(null);
    setSession(null);
  };

  const updateProfile = async (data) => {
    if (isSupabaseConfigured && supabase) {
      await api.updateProfile({ full_name: data.name, phone: data.phone }).catch(() => null);
    }
    setUser((prev) => (prev ? { ...prev, ...data } : null));
  };

  const addOrder = async (order) => {
    try {
      const created = await api.createOrder(order);
      setOrders((prev) => [created, ...prev]);
      return created;
    } catch {
      const localOrder = {
        ...order,
        id: `WV-${Date.now()}`,
        date: new Date().toISOString(),
        status: 'Processing',
      };
      setOrders((prev) => [localOrder, ...prev]);
      return localOrder;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        loading,
        orders,
        isAdmin: user?.role === 'admin',
        isSupabaseConfigured,
        login,
        register,
        logout,
        updateProfile,
        addOrder,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}

export default AuthContext;
