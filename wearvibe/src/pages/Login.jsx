/**
 * WearVibe — Dedicated Login & Registration Page (Supabase Auth)
 */
import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Login() {
  const { user, login, register, isSupabaseConfigured } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/account';

  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      navigate(redirectTo, { replace: true });
    }
  }, [user, navigate, redirectTo]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (mode === 'register' && !form.name.trim()) errs.name = 'Full name is required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = 'Enter a valid email address';
    if (form.password.length < 6) errs.password = 'Password must be at least 6 characters';
    if (mode === 'register' && form.password !== form.confirmPassword) {
      errs.confirmPassword = 'Passwords do not match';
    }
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
        addToast('Signed in successfully!', 'success');
      } else {
        await register(form.name, form.email, form.password);
        addToast('Account created! Check your email if confirmation is enabled.', 'success');
      }
      navigate(redirectTo, { replace: true });
    } catch (err) {
      addToast(err.message || 'Authentication failed', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="section-container py-12 md:py-20">
      <div className="max-w-md mx-auto bg-brand-white/95 backdrop-blur-sm border border-brand-gray-200 rounded-2xl p-6 md:p-8 shadow-xl">
        <div className="text-center mb-6">
          <span className="badge-new mb-3">Supabase Auth</span>
          <h1 className="font-heading text-3xl font-extrabold">
            {mode === 'login' ? 'Sign In to WearVibe' : 'Create Your Account'}
          </h1>
          <p className="text-sm text-brand-gray-500 mt-2">
            {mode === 'login'
              ? 'Access your orders, favorites, and exclusive drops'
              : 'Join WearVibe for faster checkout and saved favorites'}
          </p>
        </div>

        {!isSupabaseConfigured && (
          <div className="mb-5 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800">
            <strong>Local Demo Mode:</strong> Add <code>VITE_SUPABASE_URL</code> &{' '}
            <code>VITE_SUPABASE_ANON_KEY</code> in <code>.env</code> to enable live Supabase Auth.
            Use an email containing <code>admin</code> to preview the Admin Panel.
          </div>
        )}

        <div className="flex border border-brand-gray-200 rounded-xl overflow-hidden mb-6">
          <button
            type="button"
            onClick={() => { setMode('login'); setErrors({}); }}
            className={`flex-1 py-2.5 text-sm font-semibold transition-colors ${
              mode === 'login' ? 'bg-brand-black text-white' : 'hover:bg-brand-gray-100'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setMode('register'); setErrors({}); }}
            className={`flex-1 py-2.5 text-sm font-semibold transition-colors ${
              mode === 'register' ? 'bg-brand-black text-white' : 'hover:bg-brand-gray-100'
            }`}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="form-label" htmlFor="login-name">Full Name</label>
              <input
                id="login-name"
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className={`form-input ${errors.name ? 'border-red-500' : ''}`}
                placeholder="Aarav Sharma"
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>
          )}

          <div>
            <label className="form-label" htmlFor="login-email">Email Address</label>
            <input
              id="login-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className={`form-input ${errors.email ? 'border-red-500' : ''}`}
              placeholder="you@example.com"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="form-label" htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              value={form.password}
              onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
              className={`form-input ${errors.password ? 'border-red-500' : ''}`}
              placeholder="••••••••"
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>

          {mode === 'register' && (
            <div>
              <label className="form-label" htmlFor="login-confirm">Confirm Password</label>
              <input
                id="login-confirm"
                type="password"
                value={form.confirmPassword}
                onChange={(e) => setForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                className={`form-input ${errors.confirmPassword ? 'border-red-500' : ''}`}
                placeholder="••••••••"
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full rounded-xl py-3.5 disabled:opacity-60"
          >
            {submitting
              ? 'Please wait...'
              : mode === 'login'
              ? 'Sign In'
              : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-xs text-brand-gray-500 mt-6">
          By continuing, you agree to WearVibe&rsquo;s{' '}
          <Link to="/privacy-policy" className="underline hover:text-brand-orange">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
