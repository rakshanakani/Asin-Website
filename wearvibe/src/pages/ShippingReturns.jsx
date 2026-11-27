/**
 * WearVibe — Shipping & Returns Page
 */
import { Link } from 'react-router-dom';

export default function ShippingReturns() {
  return (
    <div className="section-container py-12 md:py-16 max-w-4xl mx-auto">
      <h1 className="section-title text-center mb-12">Shipping & Returns</h1>

      {/* Shipping */}
      <section className="mb-16">
        <h2 className="font-heading text-2xl font-bold mb-6">Shipping Information</h2>

        <div className="space-y-4 text-sm text-brand-gray-600 leading-relaxed mb-8">
          <p>All orders are processed within 1–2 business days (excluding weekends and holidays). Once shipped, you'll receive a confirmation email with your tracking number.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-brand-black">
                <th className="text-left py-3 font-heading font-bold">Method</th>
                <th className="text-left py-3 font-heading font-bold">Cost</th>
                <th className="text-left py-3 font-heading font-bold">Delivery Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-gray-200">
              <tr>
                <td className="py-3">Standard Shipping</td>
                <td className="py-3">Free (orders ₹1,999+) / ₹99</td>
                <td className="py-3">4–6 business days</td>
              </tr>
              <tr>
                <td className="py-3">Express Shipping</td>
                <td className="py-3">₹199</td>
                <td className="py-3">2–3 business days</td>
              </tr>
              <tr>
                <td className="py-3">Overnight Shipping</td>
                <td className="py-3">₹399</td>
                <td className="py-3">1 business day</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-brand-gray-100 rounded-xl p-5 mt-6">
          <h3 className="font-heading font-bold text-sm mb-2">International Shipping</h3>
          <p className="text-sm text-brand-gray-600">We ship to Canada, UK, and select EU countries. International orders typically take 7–14 business days. Duties and taxes may apply and are the responsibility of the buyer.</p>
        </div>
      </section>

      {/* Returns */}
      <section className="mb-16">
        <h2 className="font-heading text-2xl font-bold mb-6">Returns Policy</h2>

        <div className="space-y-4 text-sm text-brand-gray-600 leading-relaxed">
          <p>We want you to love every piece you buy from WearVibe. If something doesn't work out, we've got you covered with a <strong>30-day return policy</strong>.</p>
        </div>

        <div className="mt-6 space-y-4">
          <h3 className="font-heading font-bold">Conditions for Return</h3>
          <ul className="list-disc pl-5 space-y-2 text-sm text-brand-gray-600">
            <li>Items must be unworn, unwashed, and in original condition</li>
            <li>All original tags must be attached</li>
            <li>Items must be returned within 30 days of delivery</li>
            <li>Sale items marked as "Final Sale" are not eligible for return</li>
            <li>Undergarments and swimwear are non-returnable for hygiene reasons</li>
          </ul>
        </div>

        <div className="mt-8">
          <h3 className="font-heading font-bold mb-4">How to Return</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { step: '1', title: 'Start Return', desc: 'Log into your account, go to Orders, and select the item to return.' },
              { step: '2', title: 'Ship It Back', desc: 'Pack the item securely and use the prepaid return label sent to your email.' },
              { step: '3', title: 'Get Refunded', desc: 'Once we receive the item, your refund is processed within 3–5 business days.' },
            ].map((s) => (
              <div key={s.step} className="bg-brand-gray-100 rounded-xl p-5">
                <span className="w-8 h-8 bg-brand-black text-white rounded-full flex items-center justify-center font-heading font-bold text-sm">{s.step}</span>
                <h4 className="font-heading font-bold mt-3">{s.title}</h4>
                <p className="text-sm text-brand-gray-600 mt-1">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exchanges */}
      <section className="mb-12">
        <h2 className="font-heading text-2xl font-bold mb-4">Exchanges</h2>
        <p className="text-sm text-brand-gray-600 leading-relaxed">
          Need a different size or color? We recommend returning the original item and placing a new order to ensure the item you want is still in stock. Your return will be processed as soon as we receive it.
        </p>
      </section>

      {/* CTA */}
      <div className="text-center p-8 bg-brand-gray-100 rounded-2xl">
        <p className="text-brand-gray-500">Need more help?</p>
        <Link to="/contact" className="btn-primary mt-4 inline-flex rounded-xl">Contact Support</Link>
      </div>
    </div>
  );
}
