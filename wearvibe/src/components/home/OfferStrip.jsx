/**
 * WearVibe — Promotional Offer Strip
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function OfferStrip() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-brand-orange text-white relative overflow-hidden">
      <div className="section-container py-4 flex items-center justify-center gap-4 text-center">
        <p className="text-sm md:text-base font-semibold">
          🔥 FLASH SALE — Up to 25% off select styles. Use code{' '}
          <span className="bg-white/20 px-2 py-0.5 rounded font-bold">VIBE25</span> at checkout.
        </p>
        <Link
          to="/shop?sale=true"
          className="hidden sm:inline-flex items-center gap-1 bg-white text-brand-orange px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-brand-black hover:text-white transition-colors whitespace-nowrap"
        >
          Shop Sale
        </Link>
        <button
          onClick={() => setVisible(false)}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-white/20 rounded transition-colors"
          aria-label="Dismiss offer"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
