/**
 * WearVibe — Checkout Page (INR + MySQL Order Persistence)
 */
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  formatINR,
  FREE_SHIPPING_THRESHOLD_INR,
  STANDARD_SHIPPING_INR,
  EXPRESS_SHIPPING_INR,
} from '../utils/currency';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { user, addOrder } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: user?.email || '',
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    zip: '',
    phone: '',
    shippingMethod: 'standard',
    paymentMethod: 'upi',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    upiId: '',
  });
  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (cart.length === 0) navigate('/cart');
  }, [cart.length, navigate]);

  const shippingCost =
    form.shippingMethod === 'express'
      ? EXPRESS_SHIPPING_INR
      : cartTotal >= FREE_SHIPPING_THRESHOLD_INR
      ? 0
      : STANDARD_SHIPPING_INR;
  const total = cartTotal + shippingCost;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = 'Enter a valid email';
    if (!form.firstName.trim()) errs.firstName = 'First name is required';
    if (!form.lastName.trim()) errs.lastName = 'Last name is required';
    if (!form.address.trim()) errs.address = 'Address is required';
    if (!form.city.trim()) errs.city = 'City is required';
    if (!form.state.trim()) errs.state = 'State is required';
    if (!form.zip.match(/^\d{5,6}$/)) errs.zip = 'Enter a valid 6-digit PIN / ZIP code';
    if (form.paymentMethod === 'card') {
      if (form.cardNumber.replace(/\s/g, '').length < 13) errs.cardNumber = 'Enter a valid card number';
      if (!form.cardExpiry.match(/^\d{2}\/\d{2}$/)) errs.cardExpiry = 'Use MM/YY format';
      if (form.cardCvv.length < 3) errs.cardCvv = 'Enter a valid CVV';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      addToast('Please fix the errors in the form', 'error');
      return;
    }
    setProcessing(true);
    try {
      await addOrder({
        items: cart,
        email: form.email,
        subtotal: cartTotal,
        shippingCost,
        discount: 0,
        total,
        shippingMethod: form.shippingMethod,
        paymentMethod: form.paymentMethod,
        shipping: {
          name: `${form.firstName} ${form.lastName}`,
          address: form.address,
          apartment: form.apartment,
          city: form.city,
          state: form.state,
          zip: form.zip,
          phone: form.phone,
        },
      });
      clearCart();
      addToast('Order placed successfully! 🎉', 'success');
      navigate('/account?tab=orders');
    } finally {
      setProcessing(false);
    }
  };

  if (cart.length === 0) return null;

  return (
    <div className="section-container py-8 md:py-12">
      <h1 className="section-title mb-8">Checkout</h1>

      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="font-heading text-lg font-bold mb-4">Contact Information</h2>
              <div>
                <label className="form-label" htmlFor="email">Email</label>
                <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className={`form-input ${errors.email ? 'border-red-500' : ''}`} placeholder="you@example.com" />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold mb-4">Shipping Address</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="form-label" htmlFor="firstName">First Name</label>
                  <input id="firstName" name="firstName" value={form.firstName} onChange={handleChange} className={`form-input ${errors.firstName ? 'border-red-500' : ''}`} />
                  {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                </div>
                <div>
                  <label className="form-label" htmlFor="lastName">Last Name</label>
                  <input id="lastName" name="lastName" value={form.lastName} onChange={handleChange} className={`form-input ${errors.lastName ? 'border-red-500' : ''}`} />
                  {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                </div>
                <div className="col-span-2">
                  <label className="form-label" htmlFor="address">Address</label>
                  <input id="address" name="address" value={form.address} onChange={handleChange} className={`form-input ${errors.address ? 'border-red-500' : ''}`} placeholder="12 MG Road" />
                  {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                </div>
                <div className="col-span-2">
                  <label className="form-label" htmlFor="apartment">Apartment / Landmark (Optional)</label>
                  <input id="apartment" name="apartment" value={form.apartment} onChange={handleChange} className="form-input" placeholder="Floor 4, Indiranagar" />
                </div>
                <div>
                  <label className="form-label" htmlFor="city">City</label>
                  <input id="city" name="city" value={form.city} onChange={handleChange} className={`form-input ${errors.city ? 'border-red-500' : ''}`} placeholder="Bengaluru" />
                  {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                </div>
                <div>
                  <label className="form-label" htmlFor="state">State</label>
                  <input id="state" name="state" value={form.state} onChange={handleChange} className={`form-input ${errors.state ? 'border-red-500' : ''}`} placeholder="Karnataka" />
                  {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
                </div>
                <div>
                  <label className="form-label" htmlFor="zip">PIN Code</label>
                  <input id="zip" name="zip" value={form.zip} onChange={handleChange} className={`form-input ${errors.zip ? 'border-red-500' : ''}`} placeholder="560038" />
                  {errors.zip && <p className="text-red-500 text-xs mt-1">{errors.zip}</p>}
                </div>
                <div>
                  <label className="form-label" htmlFor="phone">Phone</label>
                  <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} className="form-input" placeholder="+91 98765 43210" />
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold mb-4">Shipping Method</h2>
              <div className="space-y-3">
                <label className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer ${form.shippingMethod === 'standard' ? 'border-brand-black bg-brand-gray-100' : 'border-brand-gray-200'}`}>
                  <div className="flex items-center gap-3">
                    <input type="radio" name="shippingMethod" value="standard" checked={form.shippingMethod === 'standard'} onChange={handleChange} />
                    <div>
                      <p className="font-semibold text-sm">Standard Delivery</p>
                      <p className="text-xs text-brand-gray-500">4–6 business days</p>
                    </div>
                  </div>
                  <span className="font-semibold text-sm">
                    {cartTotal >= FREE_SHIPPING_THRESHOLD_INR ? 'FREE' : formatINR(STANDARD_SHIPPING_INR)}
                  </span>
                </label>
                <label className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer ${form.shippingMethod === 'express' ? 'border-brand-black bg-brand-gray-100' : 'border-brand-gray-200'}`}>
                  <div className="flex items-center gap-3">
                    <input type="radio" name="shippingMethod" value="express" checked={form.shippingMethod === 'express'} onChange={handleChange} />
                    <div>
                      <p className="font-semibold text-sm">Express Delivery</p>
                      <p className="text-xs text-brand-gray-500">2–3 business days</p>
                    </div>
                  </div>
                  <span className="font-semibold text-sm">{formatINR(EXPRESS_SHIPPING_INR)}</span>
                </label>
              </div>
            </section>

            <section>
              <h2 className="font-heading text-lg font-bold mb-4">Payment Method</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {[
                  { id: 'upi', label: 'UPI / GPay' },
                  { id: 'card', label: '💳 Card' },
                  { id: 'paypal', label: 'PayPal' },
                  { id: 'cod', label: 'Cash on Delivery' },
                ].map((method) => (
                  <label
                    key={method.id}
                    className={`flex items-center justify-center p-3.5 border-2 rounded-xl cursor-pointer text-xs font-semibold ${
                      form.paymentMethod === method.id ? 'border-brand-black bg-brand-gray-100' : 'border-brand-gray-200'
                    }`}
                  >
                    <input type="radio" name="paymentMethod" value={method.id} checked={form.paymentMethod === method.id} onChange={handleChange} className="sr-only" />
                    <span>{method.label}</span>
                  </label>
                ))}
              </div>

              {form.paymentMethod === 'card' && (
                <div className="space-y-4 p-5 bg-brand-gray-100 rounded-xl">
                  <div>
                    <label className="form-label" htmlFor="cardNumber">Card Number</label>
                    <input id="cardNumber" name="cardNumber" value={form.cardNumber} onChange={handleChange} className={`form-input ${errors.cardNumber ? 'border-red-500' : ''}`} placeholder="4242 4242 4242 4242" maxLength={19} />
                    {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="form-label" htmlFor="cardExpiry">Expiry</label>
                      <input id="cardExpiry" name="cardExpiry" value={form.cardExpiry} onChange={handleChange} className={`form-input ${errors.cardExpiry ? 'border-red-500' : ''}`} placeholder="MM/YY" maxLength={5} />
                      {errors.cardExpiry && <p className="text-red-500 text-xs mt-1">{errors.cardExpiry}</p>}
                    </div>
                    <div>
                      <label className="form-label" htmlFor="cardCvv">CVV</label>
                      <input id="cardCvv" name="cardCvv" type="password" value={form.cardCvv} onChange={handleChange} className={`form-input ${errors.cardCvv ? 'border-red-500' : ''}`} placeholder="•••" maxLength={4} />
                      {errors.cardCvv && <p className="text-red-500 text-xs mt-1">{errors.cardCvv}</p>}
                    </div>
                  </div>
                  <p className="text-xs text-brand-gray-500">🔒 UI-only checkout. No real payment data is stored.</p>
                </div>
              )}
            </section>
          </div>

          <div>
            <div className="bg-brand-gray-100 rounded-2xl p-6 sticky top-28">
              <h2 className="font-heading text-lg font-bold mb-5">Order Review</h2>

              <div className="space-y-3 max-h-64 overflow-y-auto mb-5">
                {cart.map((item) => (
                  <div key={item.key} className="flex gap-3">
                    <div className="relative flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded-lg" />
                      <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-brand-black text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium truncate">{item.name}</p>
                      <p className="text-xs text-brand-gray-500">{item.size} / {item.color}</p>
                    </div>
                    <p className="text-sm font-medium">{formatINR(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-brand-gray-200 pt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-brand-gray-600">Subtotal</span>
                  <span>{formatINR(cartTotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-gray-600">Shipping</span>
                  <span>{shippingCost === 0 ? 'FREE' : formatINR(shippingCost)}</span>
                </div>
                <div className="border-t border-brand-gray-200 pt-3 flex justify-between text-base">
                  <span className="font-heading font-bold">Total</span>
                  <span className="font-heading font-bold text-xl">{formatINR(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={processing}
                className="btn-primary w-full mt-6 rounded-xl py-4 text-base disabled:opacity-70"
              >
                {processing ? 'Processing...' : `Place Order — ${formatINR(total)}`}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
