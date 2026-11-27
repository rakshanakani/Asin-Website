/**
 * WearVibe — Cart Page (INR)
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatINR, FREE_SHIPPING_THRESHOLD_INR, STANDARD_SHIPPING_INR } from '../utils/currency';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();
  const { addToast } = useToast();
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [discount, setDiscount] = useState(0);

  const shipping = cartTotal >= FREE_SHIPPING_THRESHOLD_INR ? 0 : STANDARD_SHIPPING_INR;
  const total = cartTotal - discount + shipping;

  const handleApplyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'VIBE25') {
      const disc = Math.round(cartTotal * 0.25);
      setDiscount(disc);
      setCouponApplied(true);
      addToast(`Coupon applied! You saved ${formatINR(disc)}`, 'success');
    } else if (coupon.trim()) {
      addToast('Invalid coupon code. Try VIBE25!', 'error');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="section-container py-20 text-center">
        <svg className="w-20 h-20 text-brand-gray-300 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        <h1 className="font-heading text-3xl font-bold mt-6">Your Bag is Empty</h1>
        <p className="text-brand-gray-500 mt-3 text-lg">Explore our Women&rsquo;s, Dresses, and Streetwear collections.</p>
        <Link to="/shop" className="btn-primary mt-8 inline-flex">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="section-container py-8 md:py-12">
      <h1 className="section-title">Your Bag <span className="text-brand-gray-400 text-2xl">({cartCount})</span></h1>

      <div className="grid lg:grid-cols-3 gap-8 mt-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.key}
              className="flex gap-4 p-4 bg-brand-white border border-brand-gray-200 rounded-xl hover:shadow-sm transition-shadow"
            >
              <Link to={`/product/${item.slug}`} className="flex-shrink-0 w-24 h-28 md:w-28 md:h-32 bg-brand-gray-100 rounded-lg overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
              </Link>

              <div className="flex-1 min-w-0">
                <div className="flex justify-between gap-2">
                  <div>
                    <Link to={`/product/${item.slug}`} className="font-semibold text-sm hover:text-brand-orange line-clamp-2">
                      {item.name}
                    </Link>
                    <div className="flex items-center gap-3 mt-1 text-xs text-brand-gray-500">
                      <span>Size: {item.size}</span>
                      <span>Color: {item.color}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      removeFromCart(item.key);
                      addToast(`${item.name} removed from bag`, 'info');
                    }}
                    className="p-1.5 text-brand-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
                    aria-label={`Remove ${item.name}`}
                  >
                    ✕
                  </button>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center border border-brand-gray-200 rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.key, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      className="w-8 h-8 flex items-center justify-center hover:bg-brand-gray-100 disabled:opacity-30 text-sm"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.key, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center hover:bg-brand-gray-100 text-sm"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="font-heading font-bold">{formatINR(item.price * item.quantity)}</p>
                    {item.quantity > 1 && (
                      <p className="text-xs text-brand-gray-500">{formatINR(item.price)} each</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          <Link to="/shop" className="btn-ghost inline-flex items-center gap-1 mt-4">
            ← Continue Shopping
          </Link>
        </div>

        <div>
          <div className="bg-brand-gray-100 rounded-2xl p-6 sticky top-28">
            <h2 className="font-heading text-lg font-bold mb-5">Order Summary</h2>

            <div className="flex gap-2 mb-5">
              <input
                type="text"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="Coupon code (VIBE25)"
                className="form-input text-sm py-2 flex-1"
                disabled={couponApplied}
              />
              <button
                onClick={handleApplyCoupon}
                disabled={couponApplied}
                className="px-4 py-2 bg-brand-black text-white text-sm font-semibold rounded-lg hover:bg-brand-orange transition-colors disabled:opacity-50"
              >
                {couponApplied ? 'Applied' : 'Apply'}
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-brand-gray-600">Subtotal</span>
                <span className="font-medium">{formatINR(cartTotal)}</span>
              </div>
              {couponApplied && (
                <div className="flex justify-between text-green-600">
                  <span>Discount (VIBE25)</span>
                  <span>-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-brand-gray-600">Shipping</span>
                <span className="font-medium">{shipping === 0 ? 'FREE' : formatINR(shipping)}</span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-brand-gray-500">
                  Add {formatINR(FREE_SHIPPING_THRESHOLD_INR - cartTotal)} more for free shipping
                </p>
              )}
              <div className="border-t border-brand-gray-200 pt-3 flex justify-between text-base">
                <span className="font-heading font-bold">Total</span>
                <span className="font-heading font-bold text-xl">{formatINR(total)}</span>
              </div>
            </div>

            <Link to="/checkout" className="btn-primary w-full mt-6 rounded-xl py-4 text-base">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
