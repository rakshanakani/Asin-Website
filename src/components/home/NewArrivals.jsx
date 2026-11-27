import React from 'react';
import { Link } from 'react-router-dom';
import products from '../../data/products';
import ProductCard from '../ui/ProductCard';

export default function NewArrivals() {
  const newProducts = [...products]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  return (
    <section className="py-16 lg:py-20 bg-brand-offwhite" aria-labelledby="new-arrivals-heading">
      <div className="section-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-widest uppercase bg-brand-neon/15 text-brand-black rounded-full font-body">
              Fresh In
            </span>
            <h2
              id="new-arrivals-heading"
              className="section-title font-heading text-3xl sm:text-4xl font-bold text-brand-black"
            >
              Just Dropped
            </h2>
            <p className="mt-2 text-brand-gray-600 font-body text-lg">
              Be the first to rock the newest additions to WearVibe.
            </p>
          </div>
          <Link
            to="/shop?sort=newest"
            className="inline-flex items-center gap-1.5 text-sm font-semibold font-body text-brand-orange hover:text-brand-black transition-colors whitespace-nowrap"
          >
            See All New Arrivals
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/* Product grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          role="list"
          aria-label="New arrival products"
        >
          {newProducts.map((product) => (
            <div key={product.id} role="listitem" className="animate-fade-in">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
