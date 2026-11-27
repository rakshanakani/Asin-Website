import React from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section
      className="relative w-full min-h-[90vh] bg-gradient-to-br from-brand-black via-brand-gray-900 to-brand-gray-800 overflow-hidden"
      aria-label="Hero banner"
    >
      {/* Decorative accent */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-brand-orange/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-neon/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="section-container relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 py-20 lg:py-0 lg:min-h-[90vh]">
        {/* Text content */}
        <div className="flex-1 text-center lg:text-left animate-slide-up">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-widest uppercase bg-brand-orange/10 text-brand-orange rounded-full font-body">
            New Season — FW26
          </span>
          <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold text-brand-white leading-[1.05] tracking-tight">
            Streetwear
            <br />
            That{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-neon">
              Speaks
            </span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-brand-gray-300 font-body max-w-lg mx-auto lg:mx-0">
            Bold fits. Clean lines. Zero compromise. Discover the latest drops
            designed for those who set the trend, not follow it.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <Link
              to="/shop"
              className="btn-primary inline-flex items-center gap-2 text-base px-8 py-4 rounded-lg font-semibold"
            >
              Shop New Drops
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              to="/shop?sort=popularity"
              className="btn-ghost inline-flex items-center gap-2 text-base px-8 py-4 rounded-lg font-semibold text-brand-white border border-brand-gray-700 hover:border-brand-orange transition-colors"
            >
              Explore Trending
            </Link>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex items-center gap-6 justify-center lg:justify-start text-brand-gray-500 text-sm font-body">
            <span className="flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-brand-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Free Shipping 50+
            </span>
            <span className="flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-brand-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              30-Day Returns
            </span>
            <span className="hidden sm:flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-brand-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Secure Checkout
            </span>
          </div>
        </div>

        {/* Image collage — desktop only */}
        <div className="hidden lg:flex flex-1 items-center justify-center animate-fade-in" aria-hidden="true">
          <div className="relative w-full max-w-lg xl:max-w-xl">
            {/* Main image */}
            <div className="relative z-20 rounded-2xl overflow-hidden shadow-2xl shadow-brand-black/50 border border-brand-gray-800">
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=750&fit=crop&q=80"
                alt="Streetwear model in bold urban outfit"
                className="w-full h-[480px] object-cover"
                loading="eager"
              />
            </div>
            {/* Offset top-right */}
            <div className="absolute -top-6 -right-10 z-10 w-44 h-56 rounded-xl overflow-hidden shadow-xl border border-brand-gray-800 rotate-3">
              <img
                src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=300&h=400&fit=crop&q=80"
                alt="Casual streetwear look"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
            {/* Offset bottom-left */}
            <div className="absolute -bottom-8 -left-8 z-30 w-40 h-52 rounded-xl overflow-hidden shadow-xl border border-brand-gray-800 -rotate-3">
              <img
                src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=300&h=400&fit=crop&q=80"
                alt="Sneaker close-up"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute bottom-4 right-4 z-40 bg-brand-orange text-brand-black px-4 py-2 rounded-lg text-sm font-heading font-bold shadow-lg">
              FW '26 Collection
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
