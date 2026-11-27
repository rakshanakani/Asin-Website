/**
 * WearVibe — Trending Products Section
 */
import { Link } from 'react-router-dom';
import products from '../../data/products';
import ProductCard from '../ui/ProductCard';

export default function TrendingProducts() {
  const trending = products
    .filter((p) => p.tags.includes('trending'))
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 8);

  return (
    <section className="py-16 md:py-20 bg-brand-offwhite">
      <div className="section-container">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="section-title">Trending Right Now</h2>
            <p className="text-brand-gray-500 mt-2">The styles everyone is talking about</p>
          </div>
          <Link to="/shop?sort=popularity" className="btn-ghost hidden md:inline-flex items-center gap-1">
            View All
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Mobile: horizontal scroll / Desktop: grid */}
        <div className="flex md:grid md:grid-cols-4 gap-5 overflow-x-auto scrollbar-hide pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
          {trending.map((product) => (
            <div key={product.id} className="min-w-[260px] md:min-w-0">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="text-center mt-8 md:hidden">
          <Link to="/shop?sort=popularity" className="btn-secondary">View All Trending</Link>
        </div>
      </div>
    </section>
  );
}
