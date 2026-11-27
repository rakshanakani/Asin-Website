/**
 * WearVibe — FAQ Page
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';

const faqData = [
  {
    section: 'Orders & Shipping',
    questions: [
      { q: 'How long does shipping take?', a: 'Standard shipping takes 4–6 business days and is free on orders over ₹1,999 (otherwise ₹99). Express shipping (2–3 business days) is available for ₹199.' },
      { q: 'Can I track my order?', a: 'Yes! Once your order ships, you\'ll receive a confirmation email with a tracking number. You can also track orders from your account dashboard.' },
      { q: 'Do you ship internationally?', a: 'Currently, we ship to the US, Canada, UK, and select EU countries. International shipping rates vary by destination and are calculated at checkout.' },
    ],
  },
  {
    section: 'Returns & Exchanges',
    questions: [
      { q: 'What is your return policy?', a: 'We offer a 30-day hassle-free return policy. Items must be unworn, unwashed, and have all original tags attached. Sale items are final sale.' },
      { q: 'How do I start a return?', a: 'Log into your account, go to Orders, and select the item you\'d like to return. You\'ll receive a prepaid return label via email within 24 hours.' },
      { q: 'Can I exchange for a different size?', a: 'Yes! Start a return for the original item and place a new order for the correct size. We\'ll refund the original once we receive it back.' },
    ],
  },
  {
    section: 'Products',
    questions: [
      { q: 'How do your sizes run?', a: 'Most of our tops run true to size with a modern, slightly relaxed fit. Denim sizes correspond to standard US waist measurements. Check individual product pages for specific size guides.' },
      { q: 'What materials do you use?', a: 'We use premium fabrics including heavyweight combed cotton (200–400 GSM), Japanese selvedge denim, and high-grade knit fleece. All materials are responsibly sourced.' },
      { q: 'How should I care for my WearVibe items?', a: 'Machine wash cold with like colors, tumble dry low or hang dry. Turn printed items inside out before washing. Avoid bleach and fabric softeners for best longevity.' },
    ],
  },
  {
    section: 'Account',
    questions: [
      { q: 'Do I need an account to place an order?', a: 'No, you can check out as a guest. However, creating an account lets you track orders, save items to your wishlist, and speed up future checkouts.' },
      { q: 'How do I reset my password?', a: 'Click "Forgot Password" on the sign-in page and enter your email. You\'ll receive a reset link within minutes. Check your spam folder if you don\'t see it.' },
      { q: 'Is my information secure?', a: 'Absolutely. We use industry-standard 256-bit SSL encryption for all transactions. We never store full credit card details on our servers.' },
    ],
  },
];

function AccordionItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-brand-gray-200 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-5 text-left gap-4"
        aria-expanded={open}
      >
        <span className="font-semibold text-sm md:text-base">{question}</span>
        <svg
          className={`w-5 h-5 flex-shrink-0 text-brand-gray-400 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="pb-5 pr-8 animate-slide-down">
          <p className="text-sm text-brand-gray-600 leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  const [search, setSearch] = useState('');

  const filteredData = search.trim()
    ? faqData.map((section) => ({
        ...section,
        questions: section.questions.filter(
          (q) =>
            q.q.toLowerCase().includes(search.toLowerCase()) ||
            q.a.toLowerCase().includes(search.toLowerCase())
        ),
      })).filter((section) => section.questions.length > 0)
    : faqData;

  return (
    <div className="section-container py-12 md:py-16 max-w-3xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="section-title">Frequently Asked Questions</h1>
        <p className="text-brand-gray-500 mt-3">Everything you need to know about WearVibe</p>
      </div>

      {/* Search */}
      <div className="mb-10">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search questions..."
          className="form-input text-center"
          aria-label="Search FAQ"
        />
      </div>

      {/* FAQ Sections */}
      <div className="space-y-10">
        {filteredData.map((section) => (
          <div key={section.section}>
            <h2 className="font-heading text-lg font-bold mb-2">{section.section}</h2>
            <div>
              {section.questions.map((item) => (
                <AccordionItem key={item.q} question={item.q} answer={item.a} />
              ))}
            </div>
          </div>
        ))}

        {filteredData.length === 0 && (
          <div className="text-center py-8">
            <p className="text-brand-gray-500">No results found for &ldquo;{search}&rdquo;</p>
          </div>
        )}
      </div>

      {/* CTA */}
      <div className="text-center mt-16 p-8 bg-brand-gray-100 rounded-2xl">
        <h3 className="font-heading text-xl font-bold">Still Have Questions?</h3>
        <p className="text-brand-gray-500 mt-2">Our team is here to help. Reach out and we'll get back to you within 24 hours.</p>
        <Link to="/contact" className="btn-primary mt-5 inline-flex rounded-xl">Contact Support</Link>
      </div>
    </div>
  );
}
