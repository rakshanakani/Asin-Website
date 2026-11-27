import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function OfferStrip() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div
      className="relative w-full bg-brand-orange overflow-hidden"
      role="banner"
      aria-label="Promotional offer"
    >
      <div className="section-container flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 py-3 sm:py-3.5 pr-10 sm:pr-12">
        {/* Animated scrolling text on mobile, static on desktop */}
        <p className="text-sm sm:text-base font-body font-semibold text-brand-black text-center">
          <span aria-hidden="true">🔥</span>{' '}
          <span className="font-bold">FLASH SALE</span> — Up to 25% off select styles. Use code{' '}
          <span className="inline-block bg-brand-black text-brand-orange px-2 py-0.5 rounded text-xs sm:text-sm font-mono font-bold tracking-wider">
            VIBE25
          </span>{' '}
          at checkout.
        </p>

        <Link
          to="/shop?sort=popularity"
          className="shrink-0 inline-flex items-center gap-1.5 bg-brand-black text-brand-orange text-sm font-semibold font-body px-5 py-2 rounded-lg hover:bg-brand-gray-900 transition-colors"
        >
          Shop Sale
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {/* Dismiss button */}
      <button
        type="button"
        onClick={() => setVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-brand-black/70 hover:text-brand-black hover:bg-brand-black/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-black"
        aria-label="Dismiss promotional banner"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
