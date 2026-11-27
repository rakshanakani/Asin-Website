/**
 * WearVibe — About Page
 */
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-brand-black text-brand-white py-20 md:py-28">
        <div className="section-container text-center max-w-3xl">
          <h1 className="font-heading text-4xl md:text-6xl font-extrabold">Our Story</h1>
          <p className="text-brand-gray-400 mt-6 text-lg md:text-xl leading-relaxed">
            WearVibe was born out of a simple belief: premium streetwear should be accessible to everyone — not just the select few.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-20">
        <div className="section-container max-w-4xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title">Built Different</h2>
              <div className="space-y-4 mt-6 text-brand-gray-600 leading-relaxed">
                <p>
                  Founded in 2024 in the heart of Brooklyn, New York, WearVibe started as a small passion project between friends who were tired of overpriced, overhyped fashion. We wanted to create clothing that felt as good as it looked — without the designer markup.
                </p>
                <p>
                  Every piece we design goes through multiple rounds of wear-testing by real people in real cities. From the weight of our hoodies to the cut of our tees, nothing leaves our studio until it feels right on the street.
                </p>
                <p>
                  Today, WearVibe serves a community of over 50,000 style-conscious individuals across the globe. But our mission hasn't changed: make bold, high-quality streetwear that lets you express who you are without breaking the bank.
                </p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden aspect-[4/5] bg-brand-gray-100">
              <img
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&h=750&fit=crop"
                alt="Fashion lifestyle shot"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-20 bg-brand-offwhite">
        <div className="section-container">
          <h2 className="section-title text-center mb-12">What We Stand For</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🌿',
                title: 'Sustainable Fashion',
                text: 'We use responsibly sourced materials and partner with ethical manufacturers. Our packaging is 100% recyclable and we offset our carbon footprint with every shipment.',
              },
              {
                icon: '🔥',
                title: 'Bold Expression',
                text: 'Fashion is self-expression. We design for the ones who set trends, not follow them. Every piece is meant to help you stand out and feel confident in your own skin.',
              },
              {
                icon: '🤝',
                title: 'Community First',
                text: "WearVibe is more than a brand — it's a movement. We regularly collaborate with local artists, host community pop-ups, and reinvest in the neighborhoods that inspire us.",
              },
            ].map((value) => (
              <div key={value.title} className="bg-brand-white rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
                <span className="text-4xl">{value.icon}</span>
                <h3 className="font-heading text-xl font-bold mt-4">{value.title}</h3>
                <p className="text-brand-gray-600 mt-3 text-sm leading-relaxed">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 text-center">
        <div className="section-container">
          <h2 className="section-title">Ready to Join the Vibe?</h2>
          <p className="text-brand-gray-500 mt-3 text-lg">Explore our latest collection and find your next favorite piece.</p>
          <Link to="/shop" className="btn-primary mt-8 inline-flex">Shop the Collection</Link>
        </div>
      </section>
    </div>
  );
}
