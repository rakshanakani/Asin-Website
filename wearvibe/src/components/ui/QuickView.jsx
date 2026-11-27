/**
 * WearVibe — Quick View Modal (INR)
 */
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatINR } from '../../utils/currency';

export default function QuickView({ product, isOpen, onClose }) {
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const modalRef = useRef(null);
  const { addToCart } = useCart();
  const { addToast } = useToast();

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || '');
      setSelectedColor(product.colors[0]?.name || '');
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const handleAddToCart = () => {
    if (!selectedSize) {
      addToast('Please select a size', 'error');
      return;
    }
    addToCart(product, selectedSize, selectedColor, quantity);
    addToast(`${product.name} added to bag`, 'success');
    onClose();
  };

  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view of ${product.name}`}
      >
        <div
          ref={modalRef}
          className="relative bg-brand-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-8 h-8 bg-brand-white rounded-full flex items-center justify-center shadow-md hover:bg-brand-gray-100 transition-colors"
            aria-label="Close quick view"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="grid md:grid-cols-2 gap-0">
            <div className="aspect-square md:aspect-auto bg-brand-gray-100">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none"
              />
            </div>

            <div className="p-6 md:p-8 flex flex-col">
              <p className="text-xs text-brand-gray-500 uppercase tracking-wider">
                {product.collection} • {product.category}
              </p>
              <h2 className="font-heading text-xl font-bold mt-1">{product.name}</h2>

              <div className="flex items-center gap-3 mt-3">
                <span className="text-2xl font-heading font-bold">{formatINR(product.price)}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-brand-gray-400 line-through">{formatINR(product.originalPrice)}</span>
                    <span className="badge-sale text-[10px]">-{product.discount}%</span>
                  </>
                )}
              </div>

              <p className="text-sm text-brand-gray-600 mt-4 line-clamp-3">{product.description}</p>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-gray-500 mb-2">Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[40px] h-10 px-3 border rounded-lg text-sm font-medium transition-all ${
                        selectedSize === size
                          ? 'border-brand-black bg-brand-black text-white'
                          : 'border-brand-gray-200 hover:border-brand-black'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-gray-500 mb-2">
                  Color — {selectedColor}
                </p>
                <div className="flex gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${
                        selectedColor === color.name
                          ? 'border-brand-black scale-110'
                          : 'border-brand-gray-200 hover:border-brand-gray-400'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      aria-label={color.name}
                    />
                  ))}
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <div className="flex items-center border border-brand-gray-200 rounded-lg">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-brand-gray-100 transition-colors"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="w-10 text-center font-medium text-sm">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-10 h-10 flex items-center justify-center hover:bg-brand-gray-100 transition-colors"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <button onClick={handleAddToCart} className="btn-primary flex-1 rounded-lg">
                  Add to Bag
                </button>
              </div>

              <Link
                to={`/product/${product.slug}`}
                onClick={onClose}
                className="mt-4 text-sm text-center text-brand-gray-500 hover:text-brand-orange transition-colors underline underline-offset-4"
              >
                View Full Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
