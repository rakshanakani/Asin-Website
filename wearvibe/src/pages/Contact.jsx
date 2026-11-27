/**
 * WearVibe — Contact Page
 */
import { useState } from 'react';
import { useToast } from '../context/ToastContext';

export default function Contact() {
  const { addToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', subject: 'General', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors((p) => ({ ...p, [e.target.name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = 'Enter a valid email';
    if (!form.message.trim()) errs.message = 'Message is required';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitted(true);
    addToast('Message sent! We\'ll get back to you soon.', 'success');
  };

  return (
    <div className="section-container py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="section-title">Get in Touch</h1>
        <p className="text-brand-gray-500 mt-3 text-lg">Have a question, feedback, or just want to say hi? We'd love to hear from you.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* Contact Form */}
        <div>
          {submitted ? (
            <div className="bg-brand-gray-100 rounded-2xl p-10 text-center animate-scale-in">
              <svg className="w-16 h-16 text-brand-neon mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <h3 className="font-heading text-xl font-bold mt-4">Message Sent!</h3>
              <p className="text-brand-gray-500 mt-2">Thanks for reaching out. We typically respond within 24 hours.</p>
              <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: 'General', message: '' }); }} className="btn-secondary mt-6 rounded-lg">
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="form-label" htmlFor="contact-name">Your Name</label>
                <input id="contact-name" name="name" value={form.name} onChange={handleChange} className={`form-input ${errors.name ? 'border-red-500' : ''}`} />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <label className="form-label" htmlFor="contact-email">Email</label>
                <input id="contact-email" name="email" type="email" value={form.email} onChange={handleChange} className={`form-input ${errors.email ? 'border-red-500' : ''}`} />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="form-label" htmlFor="contact-subject">Subject</label>
                <select id="contact-subject" name="subject" value={form.subject} onChange={handleChange} className="form-input">
                  <option>General</option>
                  <option>Order Issue</option>
                  <option>Returns</option>
                  <option>Collaboration</option>
                </select>
              </div>
              <div>
                <label className="form-label" htmlFor="contact-message">Message</label>
                <textarea id="contact-message" name="message" value={form.message} onChange={handleChange} rows={5} className={`form-input resize-none ${errors.message ? 'border-red-500' : ''}`} />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
              </div>
              <button type="submit" className="btn-primary w-full rounded-xl py-4">Send Message</button>
            </form>
          )}
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          {[
            { icon: '📧', title: 'Email', info: 'hello@wearvibe.com', sub: 'We reply within 24 hours' },
            { icon: '📞', title: 'Phone', info: '+1 (555) 123-4567', sub: 'Mon–Fri, 9am–6pm EST' },
            { icon: '📍', title: 'Address', info: '123 Vibe Street, Brooklyn, NY 11201', sub: 'Visit our showroom by appointment' },
          ].map((item) => (
            <div key={item.title} className="flex gap-4 p-5 bg-brand-gray-100 rounded-xl">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <h3 className="font-heading font-bold">{item.title}</h3>
                <p className="text-brand-gray-700 text-sm mt-1">{item.info}</p>
                <p className="text-brand-gray-500 text-xs mt-1">{item.sub}</p>
              </div>
            </div>
          ))}

          <div className="p-5 bg-brand-gray-100 rounded-xl">
            <h3 className="font-heading font-bold mb-2">Business Hours</h3>
            <div className="text-sm text-brand-gray-600 space-y-1">
              <p>Monday – Friday: 9:00 AM – 6:00 PM EST</p>
              <p>Saturday: 10:00 AM – 4:00 PM EST</p>
              <p>Sunday: Closed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
