/**
 * WearVibe — Testimonials Section
 */

const testimonials = [
  {
    name: 'Alex M.',
    location: 'Los Angeles, CA',
    rating: 5,
    text: 'WearVibe completely changed my wardrobe game. The quality is insane for the price — my heavyweight hoodie feels like it costs twice as much. Already placed my third order.',
    avatar: 'A',
  },
  {
    name: 'Jordan K.',
    location: 'Brooklyn, NY',
    rating: 5,
    text: 'Finally a streetwear brand that actually fits right. The oversized tees have that perfect drop shoulder without looking sloppy. The attention to detail is unmatched.',
    avatar: 'J',
  },
  {
    name: 'Sam R.',
    location: 'Chicago, IL',
    rating: 5,
    text: 'I get compliments every single time I wear my Street Runner V2s. Fast shipping, great packaging, and the product quality speaks for itself. This is my go-to brand now.',
    avatar: 'S',
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-brand-orange' : 'text-brand-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-16 md:py-20">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title">What Our Community Says</h2>
          <p className="text-brand-gray-500 mt-3">Real reviews from real people who rock WearVibe</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-brand-white border border-brand-gray-200 rounded-2xl p-7 hover:shadow-lg transition-shadow duration-300"
            >
              <StarRating rating={t.rating} />
              <p className="mt-4 text-brand-gray-600 leading-relaxed text-sm">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3 mt-6 pt-5 border-t border-brand-gray-100">
                <div className="w-10 h-10 rounded-full bg-brand-black text-brand-white flex items-center justify-center font-heading font-bold text-sm">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-brand-gray-500">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
