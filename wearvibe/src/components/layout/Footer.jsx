/**
 * WearVibe — Footer Component
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const { addToast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      addToast('Welcome to the Vibe! Check your inbox for a surprise.', 'success');
      setEmail('');
    } else {
      addToast('Please enter a valid email address.', 'error');
    }
  };

  return (
    <footer className="bg-brand-black text-brand-white mt-20 pb-24 md:pb-0">
      {/* Newsletter strip */}
      <div className="border-b border-brand-gray-800">
        <div className="section-container py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-2xl font-bold">Join the Vibe</h3>
              <p className="text-brand-gray-400 text-sm mt-1">
                Get early access to new drops and exclusive offers.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="flex-1 md:w-72 px-4 py-3 bg-brand-gray-900 border border-brand-gray-700 rounded-lg text-white placeholder-brand-gray-500 focus:outline-none focus:border-brand-orange transition-colors text-sm"
                aria-label="Email for newsletter"
              />
              <button type="submit" className="px-6 py-3 bg-brand-orange text-white font-semibold text-sm rounded-lg hover:bg-orange-600 transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="section-container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2 group">
              <svg className="w-7 h-7" viewBox="0 0 200 140" fill="none">
                <g stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20,70 60,120 100,60" />
                  <polyline points="100,60 140,120 180,70" />
                  <line x1="20" y1="70" x2="40" y2="25" />
                  <line x1="180" y1="70" x2="160" y2="25" />
                </g>
              </svg>
              <span className="font-heading font-extrabold text-lg">WEARVIBE</span>
            </Link>
            <p className="text-brand-gray-400 text-sm mt-3 leading-relaxed">
              Bold streetwear for the next generation. Designed in Brooklyn, worn worldwide.
            </p>
            {/* Social icons */}
            <div className="flex gap-4 mt-5">
              {['Instagram', 'Twitter', 'TikTok'].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  className="w-9 h-9 bg-brand-gray-800 rounded-full flex items-center justify-center hover:bg-brand-orange transition-colors"
                  aria-label={platform}
                >
                  <span className="text-xs font-bold">{platform[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Shop links */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider mb-4">Shop</h4>
            <ul className="space-y-2.5">
              <li><Link to="/shop?collection=Women" className="text-brand-gray-400 text-sm hover:text-brand-orange transition-colors">Women&rsquo;s Collection</Link></li>
              <li><Link to="/shop?dressesOnly=true" className="text-brand-gray-400 text-sm hover:text-brand-orange transition-colors">Dresses</Link></li>
              {['T-Shirts', 'Hoodies', 'Jeans', 'Sneakers', 'Accessories'].map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(cat)}`}
                    className="text-brand-gray-400 text-sm hover:text-brand-orange transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/shop?sale=true" className="text-brand-orange text-sm font-medium hover:text-orange-400 transition-colors">
                  Sale
                </Link>
              </li>
            </ul>
          </div>

          {/* Help links */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider mb-4">Help</h4>
            <ul className="space-y-2.5">
              <li><Link to="/faq" className="text-brand-gray-400 text-sm hover:text-brand-orange transition-colors">FAQ</Link></li>
              <li><Link to="/shipping-returns" className="text-brand-gray-400 text-sm hover:text-brand-orange transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/contact" className="text-brand-gray-400 text-sm hover:text-brand-orange transition-colors">Contact Us</Link></li>
              <li><Link to="/privacy-policy" className="text-brand-gray-400 text-sm hover:text-brand-orange transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2.5">
              <li><Link to="/about" className="text-brand-gray-400 text-sm hover:text-brand-orange transition-colors">About Us</Link></li>
              <li><Link to="/favorites" className="text-brand-gray-400 text-sm hover:text-brand-orange transition-colors">Favorites</Link></li>
              <li><Link to="/login" className="text-brand-gray-400 text-sm hover:text-brand-orange transition-colors">Login / Register</Link></li>
              <li><Link to="/account" className="text-brand-gray-400 text-sm hover:text-brand-orange transition-colors">My Account</Link></li>
              <li><Link to="/admin" className="text-brand-gray-400 text-sm hover:text-brand-orange transition-colors">Admin Panel</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-brand-gray-800">
        <div className="section-container py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-brand-gray-500 text-xs">
            &copy; {new Date().getFullYear()} WearVibe. All rights reserved.
          </p>
          <div className="flex items-center gap-3 text-brand-gray-500">
            <span className="text-xs">We accept:</span>
            {['Visa', 'MC', 'Amex', 'PayPal'].map((m) => (
              <span key={m} className="px-2 py-1 border border-brand-gray-700 rounded text-[10px] font-medium">
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
