/**
 * WearVibe — Product Details Page (INR)
 */
import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import products, { sampleReviews } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import ProductCard from '../components/ui/ProductCard';
import { formatINR } from '../utils/currency';

export default function ProductDetails() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addToast } = useToast();

  const [mainImage, setMainImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [isZooming, setIsZooming] = useState(false);

  useMemo(() => {
    if (product) {
      setSelectedSize('');
      setSelectedColor(product.colors[0]?.name || '');
      setMainImage(0);
      setQuantity(1);
    }
  }, [product?.id]);

  if (!product) {
    return (
      <div className="section-container py-20 text-center">
        <h1 className="text-4xl font-heading font-bold">Product Not Found</h1>
        <p className="text-brand-gray-500 mt-3">The product you&rsquo;re looking for doesn&rsquo;t exist or has been removed.</p>
        <Link to="/shop" className="btn-primary mt-6 inline-flex">Back to Shop</Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const stockStatus =
    product.stock > 20 ? { text: 'In Stock', color: 'text-green-600' }
    : product.stock > 0 ? { text: `Only ${product.stock} left`, color: 'text-orange-600' }
    : { text: 'Out of Stock', color: 'text-red-600' };

  const handleAddToCart = () => {
    if (!selectedSize) {
      addToast('Please select a size', 'error');
      return;
    }
    addToCart(product, selectedSize, selectedColor, quantity);
    addToast(`${product.name} added to bag`, 'success');
  };

  const handleZoom = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'reviews', label: `Reviews (${product.reviewCount})` },
    { id: 'shipping', label: 'Shipping' },
  ];

  return (
    <div className="section-container py-8 md:py-12">
      <nav className="flex items-center gap-2 text-sm text-brand-gray-500 mb-8" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-brand-black">Home</Link>
        <span>/</span>
        <Link to={`/shop?collection=${encodeURIComponent(product.collection)}`} className="hover:text-brand-black">
          {product.collection}
        </Link>
        <span>/</span>
        <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-brand-black">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-brand-black font-medium truncate">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <div>
          <div
            className="relative aspect-[3/4] bg-brand-gray-100 rounded-2xl overflow-hidden cursor-zoom-in"
            onMouseEnter={() => setIsZooming(true)}
            onMouseLeave={() => setIsZooming(false)}
            onMouseMove={handleZoom}
          >
            <img
              src={product.images[mainImage]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-200"
              style={isZooming ? { transform: 'scale(2)', transformOrigin: `${zoomPos.x}% ${zoomPos.y}%` } : {}}
            />
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.tags.includes('new') && <span className="badge-new">NEW</span>}
              {product.discount > 0 && <span className="badge-sale">-{product.discount}%</span>}
            </div>
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-3 mt-4 overflow-x-auto scrollbar-hide">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setMainImage(i)}
                  className={`flex-shrink-0 w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    mainImage === i ? 'border-brand-black' : 'border-transparent hover:border-brand-gray-300'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-xs text-brand-gray-500 uppercase tracking-widest">
            {product.collection} • {product.category}
          </p>
          <h1 className="font-heading text-3xl md:text-4xl font-bold mt-2">{product.name}</h1>

          <div className="flex items-center gap-3 mt-3">
            <span className="text-sm font-semibold">{product.rating} ★</span>
            <span className="text-sm text-brand-gray-500">({product.reviewCount} reviews)</span>
          </div>

          <div className="flex items-center gap-3 mt-5">
            <span className="text-3xl font-heading font-bold">{formatINR(product.price)}</span>
            {product.originalPrice && (
              <>
                <span className="text-xl text-brand-gray-400 line-through">{formatINR(product.originalPrice)}</span>
                <span className="badge-sale">Save {product.discount}%</span>
              </>
            )}
          </div>
          <p className="text-xs text-brand-gray-500 mt-1">Inclusive of all taxes (INR)</p>

          <p className={`text-sm font-medium mt-3 ${stockStatus.color}`}>{stockStatus.text}</p>
          <p className="text-brand-gray-600 mt-5 leading-relaxed">{product.description}</p>

          <div className="mt-6">
            <p className="text-sm font-semibold uppercase tracking-wider mb-2">Size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[48px] h-12 px-4 border-2 rounded-xl text-sm font-semibold transition-all ${
                    selectedSize === size
                      ? 'border-brand-black bg-brand-black text-white'
                      : 'border-brand-gray-200 hover:border-brand-black'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            {!selectedSize && <p className="text-xs text-brand-gray-500 mt-2">Please select a size</p>}
          </div>

          <div className="mt-5">
            <p className="text-sm font-semibold uppercase tracking-wider mb-2">
              Color — <span className="font-normal text-brand-gray-500">{selectedColor}</span>
            </p>
            <div className="flex gap-3">
              {product.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`w-10 h-10 rounded-full border-2 transition-all ${
                    selectedColor === color.name
                      ? 'border-brand-black ring-2 ring-brand-black ring-offset-2'
                      : 'border-brand-gray-200 hover:border-brand-gray-400'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  aria-label={color.name}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <div className="flex items-center border-2 border-brand-gray-200 rounded-xl">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-12 h-12 flex items-center justify-center hover:bg-brand-gray-100 text-lg"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-12 text-center font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-12 h-12 flex items-center justify-center hover:bg-brand-gray-100 text-lg"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="btn-primary flex-1 rounded-xl text-base py-4 disabled:opacity-50"
            >
              {product.stock === 0 ? 'Out of Stock' : 'Add to Bag'}
            </button>
          </div>

          <button
            onClick={() => {
              toggleWishlist(product);
              addToast(wishlisted ? 'Removed from favorites' : 'Saved to favorites', wishlisted ? 'info' : 'success');
            }}
            className={`btn-secondary w-full mt-3 rounded-xl ${wishlisted ? 'bg-brand-gray-100' : ''}`}
          >
            {wishlisted ? '♥ Saved in Favorites' : '♡ Save to Favorites'}
          </button>

          <div className="grid grid-cols-3 gap-4 mt-8 py-6 border-t border-brand-gray-200">
            {[
              { icon: '🚚', text: 'Free Shipping over ₹1,999' },
              { icon: '↩️', text: '30-Day Easy Returns' },
              { icon: '🔒', text: 'UPI & Card Secure' },
            ].map((badge) => (
              <div key={badge.text} className="text-center">
                <span className="text-xl">{badge.icon}</span>
                <p className="text-xs text-brand-gray-500 mt-1">{badge.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-16">
        <div className="flex border-b border-brand-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-4 text-sm font-semibold transition-colors relative ${
                activeTab === tab.id ? 'text-brand-black' : 'text-brand-gray-500 hover:text-brand-black'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-black" />}
            </button>
          ))}
        </div>

        <div className="py-8">
          {activeTab === 'description' && (
            <p className="text-brand-gray-600 leading-relaxed max-w-3xl">{product.description}</p>
          )}
          {activeTab === 'reviews' && (
            <div className="space-y-6 max-w-3xl">
              {sampleReviews.map((review) => (
                <div key={review.id} className="pb-6 border-b border-brand-gray-100 last:border-0">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-sm">{review.user} — {review.rating}★</p>
                    <span className="text-xs text-brand-gray-400">{review.date}</span>
                  </div>
                  <p className="text-sm text-brand-gray-600 mt-2">{review.text}</p>
                </div>
              ))}
            </div>
          )}
          {activeTab === 'shipping' && (
            <div className="max-w-3xl space-y-3 text-sm text-brand-gray-600">
              <p><strong>Standard Shipping:</strong> Free on orders over ₹1,999 (otherwise ₹99). 4–6 business days across India.</p>
              <p><strong>Express Shipping:</strong> ₹199. 2–3 business days.</p>
            </div>
          )}
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="mt-16">
          <h2 className="section-title mb-8">You Might Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
