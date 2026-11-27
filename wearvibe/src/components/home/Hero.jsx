/**
 * WearVibe — Hero Banner
 */
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative bg-brand-black text-brand-white overflow-hidden">
      <div className="section-container">
        <div className="grid md:grid-cols-2 items-center min-h-[70vh] md:min-h-[85vh] py-16 md:py-0 gap-8">
          {/* Left — Copy */}
          <div className="animate-slide-up z-10">
            <span className="inline-block badge-new mb-4 text-brand-black">2,200+ Styles Live</span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-extrabold leading-[1.05] tracking-tight">
              Streetwear &amp;
              <br />
              Dresses That <span className="text-brand-orange">Speak</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-brand-gray-400 max-w-lg leading-relaxed">
              Explore 1,100+ Women&rsquo;s styles &amp; 600+ signature dresses alongside bold streetwear drops — priced in INR starting at ₹499.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link to="/shop?collection=Women" className="btn-primary text-base px-8 py-4">
                Shop Women&rsquo;s (1,100+)
              </Link>
              <Link to="/shop?dressesOnly=true" className="btn-ghost text-brand-white border border-brand-gray-700 px-8 py-4 hover:border-brand-orange hover:text-brand-orange">
                Explore Dresses
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-12">
              <div>
                <p className="text-2xl font-heading font-bold text-brand-orange">2,200+</p>
                <p className="text-xs text-brand-gray-500 uppercase tracking-wider mt-1">Total Styles</p>
              </div>
              <div>
                <p className="text-2xl font-heading font-bold text-brand-neon">1,100+</p>
                <p className="text-xs text-brand-gray-500 uppercase tracking-wider mt-1">Women&rsquo;s Fits</p>
              </div>
              <div>
                <p className="text-2xl font-heading font-bold text-brand-white">600+</p>
                <p className="text-xs text-brand-gray-500 uppercase tracking-wider mt-1">Dresses</p>
              </div>
            </div>
          </div>

          {/* Right — Image collage */}
          <div className="relative hidden md:block animate-fade-in">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="rounded-2xl overflow-hidden aspect-[3/4] bg-brand-gray-900">
                  <img
                    src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=530&fit=crop"
                    alt="Women's signature dress"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    loading="eager"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-square bg-brand-gray-900">
                  <img
                    src="https://images.unsplash.com/photo-1552346154-21d32810aba3?w=400&h=400&fit=crop"
                    alt="Chunky sneakers on display"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    loading="eager"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden aspect-square bg-brand-gray-900">
                  <img
                    src="https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&h=400&fit=crop"
                    alt="Flowing maxi dress"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    loading="eager"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-[3/4] bg-brand-gray-900">
                  <img
                    src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=530&fit=crop"
                    alt="Streetwear hoodie"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    loading="eager"
                  />
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand-orange rounded-full opacity-20 blur-xl" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-brand-neon rounded-full opacity-15 blur-2xl" />
          </div>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-gray-900 to-transparent opacity-50 pointer-events-none" />
    </section>
  );
}
