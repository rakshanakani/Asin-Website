/**
 * WearVibe — New Arrivals Section
 */
import { Link } from 'react-router-dom';
import products from '../../data/products';
import ProductCard from '../ui/ProductCard';

export default function NewArrivals() {
  const newProducts = [...products]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  return (
    <section className="py-16 md:py-20">
      <div className="section-container">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="badge-new mb-3 inline-block">Fresh</span>
            <h2 className="section-title">Just Dropped</h2>
            <p className="text-brand-gray-500 mt-2">The newest additions to our collection</p>
          </div>
          <Link to="/shop?sort=newest" className="btn-ghost hidden md:inline-flex items-center gap-1">
            See All
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {newProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-8 md:hidden">
          <Link to="/shop?sort=newest" className="btn-secondary">See All New Arrivals</Link>
        </div>
      </div>
    </section>
  );
}
