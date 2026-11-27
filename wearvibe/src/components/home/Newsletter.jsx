/**
 * WearVibe — Newsletter Component
 */
import { useState } from 'react';
import { useToast } from '../../context/ToastContext';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { addToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      setSubmitted(true);
      addToast('You\'re on the list! Welcome to the Vibe.', 'success');
      setEmail('');
    } else {
      addToast('Please enter a valid email address.', 'error');
    }
  };

  return (
    <section className="py-16 md:py-20 bg-brand-black text-brand-white">
      <div className="section-container text-center max-w-2xl">
        <h2 className="font-heading text-3xl md:text-4xl font-bold">Join the Vibe</h2>
        <p className="text-brand-gray-400 mt-3 text-lg">
          Be the first to know about new drops, exclusive offers, and style tips.
        </p>

        {submitted ? (
          <div className="mt-8 p-6 bg-brand-gray-900 rounded-2xl animate-scale-in">
            <svg className="w-12 h-12 text-brand-neon mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <p className="mt-3 font-semibold text-lg">You&rsquo;re in!</p>
            <p className="text-brand-gray-400 text-sm mt-1">Check your inbox for a welcome surprise.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-5 py-3.5 bg-brand-gray-900 border border-brand-gray-700 rounded-xl text-white placeholder-brand-gray-500 focus:outline-none focus:border-brand-orange transition-colors"
              aria-label="Email for newsletter"
              required
            />
            <button
              type="submit"
              className="px-8 py-3.5 bg-brand-orange text-white font-heading font-bold text-sm uppercase tracking-wider rounded-xl hover:bg-orange-600 transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        )}

        <p className="text-brand-gray-600 text-xs mt-4">
          We respect your privacy. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
