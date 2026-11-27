/**
 * WearVibe — Backend API Client
 * Automatically attaches Supabase JWT Bearer token when signed in.
 */
import supabase from '../lib/supabase';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function getAuthHeaders() {
  if (!supabase) return {};
  const { data } = await supabase.auth.getSession();
  const token = data?.session?.access_token;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function apiRequest(endpoint, options = {}) {
  const authHeaders = await getAuthHeaders();
  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders,
      ...(options.headers || {}),
    },
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.error || `Request failed (${res.status})`);
  }
  return res.json();
}

export const api = {
  health: () => apiRequest('/health'),
  getProducts: (params) => apiRequest(`/products?${new URLSearchParams(params)}`),
  getProductBySlug: (slug) => apiRequest(`/products/${slug}`),
  syncAuth: () => apiRequest('/auth/sync', { method: 'POST' }),
  updateProfile: (data) => apiRequest('/auth/profile', { method: 'PATCH', body: JSON.stringify(data) }),
  getFavorites: () => apiRequest('/favorites'),
  addFavorite: (productId) => apiRequest(`/favorites/${productId}`, { method: 'POST' }),
  removeFavorite: (productId) => apiRequest(`/favorites/${productId}`, { method: 'DELETE' }),
  getOrders: () => apiRequest('/orders'),
  createOrder: (order) => apiRequest('/orders', { method: 'POST', body: JSON.stringify(order) }),
  admin: {
    stats: () => apiRequest('/admin/stats'),
    createProduct: (data) => apiRequest('/admin/products', { method: 'POST', body: JSON.stringify(data) }),
    updateProduct: (id, data) => apiRequest(`/admin/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    deleteProduct: (id) => apiRequest(`/admin/products/${id}`, { method: 'DELETE' }),
    getOrders: () => apiRequest('/admin/orders'),
    updateOrderStatus: (id, status) => apiRequest(`/admin/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  },
};

export default api;
