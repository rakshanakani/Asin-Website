/**
 * WearVibe — Account Page (Supabase Auth + MySQL Orders & Favorites)
 */
import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatINR } from '../utils/currency';

export default function Account() {
  const { user, orders, isAdmin, login, register, logout, updateProfile } = useAuth();
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { addToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const [authMode, setAuthMode] = useState('login');
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'profile');
  const [editing, setEditing] = useState(false);

  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [authErrors, setAuthErrors] = useState({});
  const [profileForm, setProfileForm] = useState({ name: '', email: '' });

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab) setActiveTab(tab);
  }, [searchParams]);

  useEffect(() => {
    if (user) {
      setProfileForm({ name: user.name, email: user.email });
    }
  }, [user]);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (authMode === 'register' && !authForm.name.trim()) errs.name = 'Name is required';
    if (!authForm.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = 'Enter a valid email';
    if (authForm.password.length < 6) errs.password = 'Password must be at least 6 characters';
    if (authMode === 'register' && authForm.password !== authForm.confirmPassword) errs.confirmPassword = 'Passwords do not match';

    setAuthErrors(errs);
    if (Object.keys(errs).length > 0) return;

    try {
      if (authMode === 'login') {
        await login(authForm.email, authForm.password);
        addToast('Welcome back!', 'success');
      } else {
        await register(authForm.name, authForm.email, authForm.password);
        addToast('Account created successfully!', 'success');
      }
    } catch (err) {
      addToast(err.message || 'Authentication failed', 'error');
    }
  };

  const handleProfileSave = async () => {
    if (profileForm.name.trim() && profileForm.email.trim()) {
      await updateProfile(profileForm);
      setEditing(false);
      addToast('Profile updated', 'success');
    }
  };

  if (!user) {
    return (
      <div className="section-container py-12 max-w-md mx-auto">
        <div className="text-center mb-8">
          <h1 className="section-title">{authMode === 'login' ? 'Welcome Back' : 'Create Account'}</h1>
          <p className="text-brand-gray-500 mt-2">
            {authMode === 'login' ? 'Sign in with Supabase Auth' : 'Join the WearVibe community'}
          </p>
        </div>

        <div className="flex border border-brand-gray-200 rounded-xl overflow-hidden mb-6">
          <button
            onClick={() => { setAuthMode('login'); setAuthErrors({}); }}
            className={`flex-1 py-3 text-sm font-semibold transition-colors ${authMode === 'login' ? 'bg-brand-black text-white' : 'hover:bg-brand-gray-100'}`}
          >
            Sign In
          </button>
          <button
            onClick={() => { setAuthMode('register'); setAuthErrors({}); }}
            className={`flex-1 py-3 text-sm font-semibold transition-colors ${authMode === 'register' ? 'bg-brand-black text-white' : 'hover:bg-brand-gray-100'}`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleAuthSubmit} className="space-y-4">
          {authMode === 'register' && (
            <div>
              <label className="form-label" htmlFor="auth-name">Full Name</label>
              <input id="auth-name" value={authForm.name} onChange={(e) => setAuthForm((p) => ({ ...p, name: e.target.value }))} className={`form-input ${authErrors.name ? 'border-red-500' : ''}`} />
              {authErrors.name && <p className="text-red-500 text-xs mt-1">{authErrors.name}</p>}
            </div>
          )}
          <div>
            <label className="form-label" htmlFor="auth-email">Email</label>
            <input id="auth-email" type="email" value={authForm.email} onChange={(e) => setAuthForm((p) => ({ ...p, email: e.target.value }))} className={`form-input ${authErrors.email ? 'border-red-500' : ''}`} placeholder="you@example.com" />
            {authErrors.email && <p className="text-red-500 text-xs mt-1">{authErrors.email}</p>}
          </div>
          <div>
            <label className="form-label" htmlFor="auth-password">Password</label>
            <input id="auth-password" type="password" value={authForm.password} onChange={(e) => setAuthForm((p) => ({ ...p, password: e.target.value }))} className={`form-input ${authErrors.password ? 'border-red-500' : ''}`} placeholder="••••••••" />
            {authErrors.password && <p className="text-red-500 text-xs mt-1">{authErrors.password}</p>}
          </div>
          {authMode === 'register' && (
            <div>
              <label className="form-label" htmlFor="auth-confirm">Confirm Password</label>
              <input id="auth-confirm" type="password" value={authForm.confirmPassword} onChange={(e) => setAuthForm((p) => ({ ...p, confirmPassword: e.target.value }))} className={`form-input ${authErrors.confirmPassword ? 'border-red-500' : ''}`} placeholder="••••••••" />
              {authErrors.confirmPassword && <p className="text-red-500 text-xs mt-1">{authErrors.confirmPassword}</p>}
            </div>
          )}
          <button type="submit" className="btn-primary w-full rounded-xl py-4">
            {authMode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    );
  }

  const dashboardTabs = [
    { id: 'profile', label: 'Profile' },
    { id: 'orders', label: 'Orders' },
    { id: 'wishlist', label: `Favorites (${wishlist.length})` },
  ];

  return (
    <div className="section-container py-8 md:py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="section-title">Hey, {user.name} 👋</h1>
          <p className="text-brand-gray-500 mt-1">Manage your account, orders, and saved favorites</p>
        </div>
        <div className="flex items-center gap-3">
          {isAdmin && (
            <Link to="/admin" className="btn-primary rounded-xl text-xs py-2.5 px-5">
              Open Admin Panel
            </Link>
          )}
          <button onClick={() => { logout(); addToast('Signed out', 'info'); }} className="btn-ghost text-sm text-brand-gray-500 hover:text-red-500">
            Sign Out
          </button>
        </div>
      </div>

      <div className="flex border-b border-brand-gray-200 mb-8 overflow-x-auto">
        {dashboardTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setSearchParams({ tab: tab.id }); }}
            className={`px-6 py-4 text-sm font-semibold whitespace-nowrap transition-colors relative ${
              activeTab === tab.id ? 'text-brand-black' : 'text-brand-gray-500 hover:text-brand-black'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-black" />}
          </button>
        ))}
      </div>

      {activeTab === 'profile' && (
        <div className="max-w-lg">
          {editing ? (
            <div className="space-y-4">
              <div>
                <label className="form-label">Name</label>
                <input value={profileForm.name} onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))} className="form-input" />
              </div>
              <div>
                <label className="form-label">Email</label>
                <input value={profileForm.email} disabled className="form-input opacity-70" />
              </div>
              <div className="flex gap-3">
                <button onClick={handleProfileSave} className="btn-primary rounded-lg">Save</button>
                <button onClick={() => setEditing(false)} className="btn-secondary rounded-lg">Cancel</button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-5 bg-brand-gray-100 rounded-xl">
                <div className="w-14 h-14 rounded-full bg-brand-black text-white flex items-center justify-center font-heading font-bold text-xl">
                  {user.name[0].toUpperCase()}
                </div>
                <div>
                  <p className="font-heading font-bold text-lg">{user.name}</p>
                  <p className="text-brand-gray-500 text-sm">{user.email}</p>
                  <span className="badge bg-brand-gray-200 text-brand-black mt-1">{user.role || 'customer'}</span>
                </div>
              </div>
              <button onClick={() => setEditing(true)} className="btn-secondary rounded-lg text-sm">
                Edit Profile
              </button>
            </div>
          )}
        </div>
      )}

      {activeTab === 'orders' && (
        <div>
          {orders.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-brand-gray-500 text-lg">No orders yet</p>
              <Link to="/shop" className="btn-primary mt-4 inline-flex">Start Shopping</Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="border border-brand-gray-200 rounded-xl p-5">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <p className="font-heading font-bold">{order.id}</p>
                      <p className="text-sm text-brand-gray-500">{new Date(order.date).toLocaleDateString('en-IN')}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="badge bg-yellow-100 text-yellow-800">{order.status}</span>
                      <span className="font-heading font-bold">{formatINR(order.total)}</span>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3 overflow-x-auto">
                    {(order.items || []).slice(0, 4).map((item) => (
                      <img key={item.key} src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded-lg" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'wishlist' && (
        <div>
          {wishlist.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-brand-gray-500 text-lg">No favorites saved yet</p>
              <Link to="/shop" className="btn-primary mt-4 inline-flex">Discover Products</Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              {wishlist.map((item) => (
                <div key={item.id} className="border border-brand-gray-200 rounded-xl overflow-hidden group">
                  <Link to={`/product/${item.slug}`} className="block aspect-square bg-brand-gray-100">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
                  </Link>
                  <div className="p-4">
                    <p className="text-xs text-brand-gray-500">{item.category}</p>
                    <p className="font-semibold text-sm mt-1 truncate">{item.name}</p>
                    <p className="font-heading font-bold mt-1">{formatINR(item.price)}</p>
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() => { addToCart({ ...item, images: [item.image], sizes: ['M'], colors: [{ name: 'Black', hex: '#000' }] }, 'M', 'Black'); addToast('Added to bag', 'success'); }}
                        className="btn-primary text-xs flex-1 py-2 rounded-lg"
                      >
                        Add to Bag
                      </button>
                      <button
                        onClick={() => { removeFromWishlist(item.id); addToast('Removed from favorites', 'info'); }}
                        className="p-2 border border-brand-gray-200 rounded-lg hover:border-red-500 hover:text-red-500"
                        aria-label="Remove"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
