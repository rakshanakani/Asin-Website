/**
 * WearVibe — Category Highlights (Women's, Dresses & Streetwear)
 */
import { Link } from 'react-router-dom';

const categoryData = [
  { name: 'Midi Dresses', to: '/shop?collection=Women&category=Midi+Dresses', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop' },
  { name: 'Maxi Dresses', to: '/shop?collection=Women&category=Maxi+Dresses', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&h=500&fit=crop' },
  { name: 'Bodycon & Wrap', to: '/shop?dressesOnly=true', image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400&h=500&fit=crop' },
  { name: 'Hoodies', to: '/shop?category=Hoodies', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop' },
  { name: 'Sneakers', to: '/shop?category=Sneakers', image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=400&h=500&fit=crop' },
];

export default function CategoryHighlights() {
  return (
    <section className="py-16 md:py-20">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="section-title">Shop by Category</h2>
          <p className="text-brand-gray-500 mt-3">1,100+ Women&rsquo;s fits, 600+ Dresses, and 1,000+ Streetwear essentials</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {categoryData.map((cat) => (
            <Link
              key={cat.name}
              to={cat.to}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-brand-gray-200"
            >
              <img
                src={cat.image}
                alt={`Shop ${cat.name}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-white font-heading font-bold text-lg">{cat.name}</p>
                <span className="inline-flex items-center gap-1 text-white/80 text-sm mt-1 group-hover:text-brand-orange transition-colors">
                  Shop Now
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
