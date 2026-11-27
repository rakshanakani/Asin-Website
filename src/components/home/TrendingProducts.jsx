import React from 'react';
import { Link } from 'react-router-dom';
import products from '../../data/products';
import ProductCard from '../ui/ProductCard';

export default function TrendingProducts() {
  const trendingProducts = products
    .filter((product) => product.tags && product.tags.includes('trending'))
    .slice(0, 8);

  return (
    <section className="py-16 lg:py-20 bg-brand-white" aria-labelledby="trending-heading">
      <div className="section-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <h2
              id="trending-heading"
              className="section-title font-heading text-3xl sm:text-4xl font-bold text-brand-black"
            >
              Trending Right Now
            </h2>
            <p className="mt-2 text-brand-gray-600 font-body text-lg">
              The pieces everyone is adding to their rotation this week.
            </p>
          </div>
          <Link
            to="/shop?sort=popularity"
            className="inline-flex items-center gap-1.5 text-sm font-semibold font-body text-brand-orange hover:text-brand-black transition-colors whitespace-nowrap"
          >
            View All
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

        {/* Mobile: horizontal scroll / Desktop: grid */}
        <div className="lg:hidden -mx-4 px-4">
          <div
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
            role="list"
            aria-label="Trending products"
          >
            {trendingProducts.map((product) => (
              <div
                key={product.id}
                className="snap-start shrink-0 w-[72%] sm:w-[48%]"
                role="listitem"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>

        <div className="hidden lg:grid grid-cols-4 gap-6" role="list" aria-label="Trending products">
          {trendingProducts.map((product) => (
            <div key={product.id} role="listitem">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
