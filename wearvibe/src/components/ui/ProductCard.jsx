/**
 * WearVibe — Product Card Component (INR + Favorites)
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import { formatINR } from '../../utils/currency';

export default function ProductCard({ product, onQuickView }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToast } = useToast();
  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[0], product.colors[0].name);
    addToast(`${product.name} added to bag`, 'success');
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    addToast(
      wishlisted ? 'Removed from favorites' : 'Saved to favorites',
      wishlisted ? 'info' : 'success'
    );
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) onQuickView(product);
  };

  return (
    <Link to={`/product/${product.slug}`} className="product-card group block">
      <div className="relative aspect-[3/4] bg-brand-gray-100 overflow-hidden">
        {!imageLoaded && <div className="absolute inset-0 skeleton" />}
        <img
          src={product.images[0]}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
        />

        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.tags.includes('new') && <span className="badge-new text-[10px]">NEW</span>}
          {product.discount > 0 && <span className="badge-sale text-[10px]">-{product.discount}%</span>}
          {product.tags.includes('trending') && <span className="badge-trending text-[10px]">TRENDING</span>}
        </div>

        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-2 group-hover:translate-x-0">
          <button
            onClick={handleWishlist}
            className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-colors ${
              wishlisted
                ? 'bg-brand-orange text-white'
                : 'bg-brand-white text-brand-black hover:bg-brand-orange hover:text-white'
            }`}
            aria-label={wishlisted ? 'Remove from favorites' : 'Save to favorites'}
          >
            <svg className="w-4 h-4" fill={wishlisted ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>

          {onQuickView && (
            <button
              onClick={handleQuickView}
              className="w-9 h-9 rounded-full bg-brand-white text-brand-black flex items-center justify-center shadow-md hover:bg-brand-orange hover:text-white transition-colors"
              aria-label="Quick view"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </button>
          )}

          <button
            onClick={handleAddToCart}
            className="w-9 h-9 rounded-full bg-brand-white text-brand-black flex items-center justify-center shadow-md hover:bg-brand-orange hover:text-white transition-colors"
            aria-label="Add to cart"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </button>
        </div>

        <button
          onClick={handleAddToCart}
          className="md:hidden absolute bottom-3 right-3 w-10 h-10 rounded-full bg-brand-black text-white flex items-center justify-center shadow-lg active:scale-90 transition-transform"
          aria-label="Add to cart"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      <div className="p-4">
        <p className="text-xs text-brand-gray-500 uppercase tracking-wider">
          {product.collection} • {product.category}
        </p>
        <h3 className="font-semibold text-sm mt-1 line-clamp-2 group-hover:text-brand-orange transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mt-2">
          <span className="font-heading font-bold text-base">{formatINR(product.price)}</span>
          {product.originalPrice && (
            <span className="text-brand-gray-400 text-sm line-through">{formatINR(product.originalPrice)}</span>
          )}
        </div>

        <div className="flex items-center gap-1.5 mt-2">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-3 h-3 ${i < Math.round(product.rating) ? 'text-brand-orange' : 'text-brand-gray-300'}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-xs text-brand-gray-400">({product.reviewCount})</span>
        </div>
      </div>
    </Link>
  );
}
