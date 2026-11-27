/**
 * WearVibe — Favorites Page
 * Displays saved favorite items synced with MySQL (or localStorage for guests).
 */
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatINR } from '../utils/currency';

export default function Favorites() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { addToast } = useToast();

  return (
    <div className="section-container py-10 md:py-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span className="badge-trending mb-2">Saved Styles</span>
          <h1 className="section-title">
            Your Favorites <span className="text-brand-gray-400 text-2xl">({wishlist.length})</span>
          </h1>
          <p className="text-brand-gray-500 text-sm mt-1">
            Pieces you&rsquo;ve hearted across Women&rsquo;s, Dresses, and Streetwear collections.
          </p>
        </div>
        <Link to="/shop?collection=Women" className="btn-secondary rounded-xl text-xs py-2.5 px-5">
          Explore Women&rsquo;s Collection
        </Link>
      </div>

      {wishlist.length === 0 ? (
        <div className="text-center py-20 bg-brand-white/80 border border-brand-gray-200 rounded-2xl">
          <svg className="w-16 h-16 text-brand-gray-300 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <h2 className="font-heading text-2xl font-bold mt-4">No favorites yet</h2>
          <p className="text-brand-gray-500 mt-2 text-sm">
            Tap the heart icon on any dress, hoodie, or sneaker to save it here.
          </p>
          <Link to="/shop" className="btn-primary mt-6 rounded-xl">
            Browse 2,200+ Styles
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {wishlist.map((item) => (
            <div
              key={item.id}
              className="bg-brand-white border border-brand-gray-200 rounded-xl overflow-hidden group hover:shadow-lg transition-all"
            >
              <Link to={`/product/${item.slug}`} className="block aspect-[3/4] bg-brand-gray-100 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </Link>
              <div className="p-4">
                <p className="text-xs text-brand-gray-500 uppercase tracking-wider">{item.category}</p>
                <Link
                  to={`/product/${item.slug}`}
                  className="font-semibold text-sm mt-1 block truncate hover:text-brand-orange transition-colors"
                >
                  {item.name}
                </Link>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="font-heading font-bold">{formatINR(item.price)}</span>
                  {item.originalPrice && (
                    <span className="text-xs text-brand-gray-400 line-through">
                      {formatINR(item.originalPrice)}
                    </span>
                  )}
                </div>
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => {
                      addToCart(
                        { ...item, images: [item.image], sizes: ['M'], colors: [{ name: 'Black', hex: '#0A0A0A' }] },
                        'M',
                        'Black'
                      );
                      addToast(`${item.name} added to bag`, 'success');
                    }}
                    className="btn-primary text-xs flex-1 py-2 rounded-lg"
                  >
                    Add to Bag
                  </button>
                  <button
                    onClick={() => {
                      removeFromWishlist(item.id);
                      addToast('Removed from favorites', 'info');
                    }}
                    className="p-2 border border-brand-gray-200 rounded-lg hover:border-red-500 hover:text-red-500 transition-colors"
                    aria-label="Remove from favorites"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
