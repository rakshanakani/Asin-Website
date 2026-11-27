import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/home/Hero';
import OfferStrip from '../components/home/OfferStrip';
import CategoryHighlights from '../components/home/CategoryHighlights';
import NewArrivals from '../components/home/NewArrivals';
import TrendingProducts from '../components/home/TrendingProducts';
import Testimonials from '../components/home/Testimonials';

export default function Home() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setSubscribed(true);
      setSubmitting(false);
      setEmail('');
    }, 800);
  };

  return (
    <main>
      {/* Hero */}
      <Hero />

      {/* Promotional strip */}
      <OfferStrip />

      {/* Category highlights */}
      <CategoryHighlights />

      {/* New Arrivals */}
      <NewArrivals />

      {/* Trending products */}
      <TrendingProducts />

      {/* Testimonials */}
      <Testimonials />

      {/* Newsletter section */}
      <section
        className="py-16 lg:py-20 bg-brand-black relative overflow-hidden"
        aria-labelledby="newsletter-heading"
      >
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-brand-neon/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" aria-hidden="true" />

        <div className="section-container relative z-10 text-center max-w-2xl mx-auto">
          <span className="inline-block px-4 py-1.5 mb-5 text-xs font-semibold tracking-widest uppercase bg-brand-orange/10 text-brand-orange rounded-full font-body">
            Stay in the Loop
          </span>

          <h2
            id="newsletter-heading"
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-white"
          >
            Join the Vibe
          </h2>
          <p className="mt-4 text-brand-gray-400 font-body text-lg max-w-md mx-auto">
            Get early access to drops, exclusive discounts, and style tips delivered straight to your inbox.
          </p>

          {subscribed ? (
            <div className="mt-8 animate-scale-in">
              <div className="inline-flex items-center gap-2 bg-brand-neon/15 text-brand-neon px-6 py-4 rounded-xl">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-body font-semibold">
                  You're in! Welcome to the WearVibe community.
                </span>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="mt-8 flex flex-col sm:flex-row items-stretch gap-3 max-w-lg mx-auto"
              aria-label="Newsletter subscription"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="form-input flex-1 px-5 py-3.5 bg-brand-gray-900 border border-brand-gray-700 rounded-xl text-brand-white placeholder:text-brand-gray-500 font-body focus:border-brand-orange focus:ring-brand-orange/30 focus:ring-2 outline-none transition-all"
              />
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary px-8 py-3.5 rounded-xl font-semibold font-body text-base whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <svg
                      className="animate-spin w-4 h-4"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Subscribing…
                  </>
                ) : (
                  'Subscribe'
                )}
              </button>
            </form>
          )}

          <p className="mt-5 text-xs text-brand-gray-600 font-body">
            No spam, ever. Unsubscribe anytime.{' '}
            <Link
              to="/privacy-policy"
              className="underline underline-offset-2 hover:text-brand-gray-400 transition-colors"
            >
              Privacy Policy
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
