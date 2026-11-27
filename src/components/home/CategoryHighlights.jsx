import React from 'react';
import { Link } from 'react-router-dom';

const categoryData = [
  {
    name: 'T-Shirts',
    slug: 't-shirts',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop&q=80',
  },
  {
    name: 'Hoodies',
    slug: 'hoodies',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=800&fit=crop&q=80',
  },
  {
    name: 'Jeans',
    slug: 'jeans',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=800&fit=crop&q=80',
  },
  {
    name: 'Sneakers',
    slug: 'sneakers',
    image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600&h=800&fit=crop&q=80',
  },
  {
    name: 'Accessories',
    slug: 'accessories',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&h=800&fit=crop&q=80',
  },
];

export default function CategoryHighlights() {
  return (
    <section className="py-16 lg:py-20 bg-brand-offwhite" aria-labelledby="categories-heading">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2
            id="categories-heading"
            className="section-title font-heading text-3xl sm:text-4xl font-bold text-brand-black"
          >
            Shop by Category
          </h2>
          <p className="mt-3 text-brand-gray-600 font-body text-lg max-w-md mx-auto">
            Find your next staple piece across our curated collections.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {categoryData.map((category) => (
            <Link
              key={category.slug}
              to={`/shop?category=${category.slug}`}
              className="group relative block rounded-xl overflow-hidden aspect-[3/4] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2"
              aria-label={`Shop ${category.name}`}
            >
              {/* Background image */}
              <img
                src={category.image}
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                loading="lazy"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-brand-black/30 to-transparent transition-colors duration-300 group-hover:from-brand-black/90 group-hover:via-brand-black/50" />

              {/* Content */}
              <div className="relative z-10 flex flex-col items-center justify-end h-full p-5 pb-6 text-center">
                <h3 className="font-heading text-lg sm:text-xl font-bold text-brand-white tracking-wide">
                  {category.name}
                </h3>
                <span className="mt-2 inline-flex items-center gap-1 text-sm font-body font-medium text-brand-orange opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  Shop Now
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
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
