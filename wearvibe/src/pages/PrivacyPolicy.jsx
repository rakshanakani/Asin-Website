/**
 * WearVibe — Privacy Policy Page
 */

export default function PrivacyPolicy() {
  return (
    <div className="section-container py-12 md:py-16 max-w-3xl mx-auto">
      <h1 className="section-title text-center mb-4">Privacy Policy</h1>
      <p className="text-center text-brand-gray-500 text-sm mb-12">Last updated: November 1, 2024</p>

      <div className="prose-sm space-y-8 text-brand-gray-600 leading-relaxed">
        <section>
          <h2 className="font-heading text-xl font-bold text-brand-black mb-3">1. Information We Collect</h2>
          <p>When you visit WearVibe or make a purchase, we collect the following types of information:</p>
          <ul className="list-disc pl-5 mt-3 space-y-2 text-sm">
            <li><strong>Personal Information:</strong> Name, email address, shipping address, phone number, and payment details provided during checkout.</li>
            <li><strong>Account Information:</strong> Login credentials and profile preferences when you create an account.</li>
            <li><strong>Usage Data:</strong> Browsing behavior, pages visited, products viewed, and interactions with our website, collected through cookies and similar technologies.</li>
            <li><strong>Device Information:</strong> Browser type, operating system, IP address, and screen resolution.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-brand-black mb-3">2. How We Use Your Information</h2>
          <p>We use your information to:</p>
          <ul className="list-disc pl-5 mt-3 space-y-2 text-sm">
            <li>Process and fulfill your orders</li>
            <li>Communicate with you about your orders, account, and promotions</li>
            <li>Improve our website, products, and customer experience</li>
            <li>Personalize product recommendations and marketing content</li>
            <li>Detect and prevent fraud or unauthorized activity</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-brand-black mb-3">3. Sharing Your Information</h2>
          <p>We do not sell your personal information. We may share your data with:</p>
          <ul className="list-disc pl-5 mt-3 space-y-2 text-sm">
            <li><strong>Service Providers:</strong> Shipping carriers, payment processors, and email service providers who help us operate our business.</li>
            <li><strong>Legal Requirements:</strong> When required by law, court order, or governmental authority.</li>
            <li><strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of assets.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-brand-black mb-3">4. Data Security</h2>
          <p>We implement industry-standard security measures including 256-bit SSL encryption, secure data storage, and regular security audits. However, no method of electronic transmission or storage is 100% secure, and we cannot guarantee absolute security.</p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-brand-black mb-3">5. Your Rights</h2>
          <p>Depending on your location, you may have the right to:</p>
          <ul className="list-disc pl-5 mt-3 space-y-2 text-sm">
            <li>Access, correct, or delete your personal data</li>
            <li>Opt out of marketing communications</li>
            <li>Request a copy of the data we hold about you</li>
            <li>Restrict or object to certain data processing</li>
          </ul>
          <p className="mt-3">To exercise these rights, contact us at <a href="mailto:privacy@wearvibe.com" className="text-brand-orange underline underline-offset-4">privacy@wearvibe.com</a>.</p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-brand-black mb-3">6. Cookies</h2>
          <p>We use cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, and personalize content. You can manage your cookie preferences through your browser settings.</p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-bold text-brand-black mb-3">7. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, contact us at:</p>
          <div className="mt-3 text-sm">
            <p><strong>WearVibe Inc.</strong></p>
            <p>123 Vibe Street, Brooklyn, NY 11201</p>
            <p>Email: <a href="mailto:privacy@wearvibe.com" className="text-brand-orange underline underline-offset-4">privacy@wearvibe.com</a></p>
          </div>
        </section>
      </div>
    </div>
  );
}
