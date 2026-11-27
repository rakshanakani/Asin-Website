/**
 * WearVibe — Header Component
 * Sticky navigation with Women's & Dresses mega menu, search, favorites, cart, login & admin link.
 */
import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import products, { categories, dressCategories } from '../../data/products';
import { formatINR } from '../../utils/currency';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const { user, isAdmin } = useAuth();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const suggestions =
    searchQuery.length >= 2
      ? products
          .filter(
            (p) =>
              p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.collection.toLowerCase().includes(searchQuery.toLowerCase())
          )
          .slice(0, 6)
      : [];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-brand-black text-brand-white text-center py-2 px-3 text-xs font-medium tracking-wide">
        FREE SHIPPING OVER ₹1,999 &nbsp;|&nbsp; 1,100+ WOMEN&rsquo;S &amp; DRESSES DROPPED &nbsp;|&nbsp; CODE{' '}
        <span className="text-brand-orange font-bold">VIBE25</span>
      </div>

      <header
        className={`sticky top-0 z-50 bg-brand-white/95 backdrop-blur-md transition-shadow duration-300 ${
          isScrolled ? 'shadow-md' : 'border-b border-brand-gray-100'
        }`}
      >
        <div className="section-container">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Mobile hamburger */}
            <button
              className="md:hidden p-2 -ml-2"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group" aria-label="WearVibe Home">
              <svg className="w-8 h-8 md:w-9 md:h-9" viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20,70 60,120 100,60" />
                  <polyline points="100,60 140,120 180,70" />
                  <line x1="20" y1="70" x2="40" y2="25" />
                  <line x1="180" y1="70" x2="160" y2="25" />
                </g>
              </svg>
              <span className="font-heading font-extrabold text-xl md:text-2xl tracking-tight group-hover:text-brand-orange transition-colors">
                WEARVIBE
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-7" aria-label="Main navigation">
              <Link to="/shop" className="text-sm font-semibold uppercase tracking-wider hover:text-brand-orange transition-colors">
                Shop All
              </Link>
              <Link to="/shop?collection=Women" className="text-sm font-semibold uppercase tracking-wider hover:text-brand-orange transition-colors">
                Women
              </Link>
              <Link to="/shop?dressesOnly=true" className="text-sm font-semibold uppercase tracking-wider text-brand-orange hover:opacity-80 transition-opacity">
                Dresses
              </Link>
              <div
                className="relative"
                onMouseEnter={() => setMegaMenuOpen(true)}
                onMouseLeave={() => setMegaMenuOpen(false)}
              >
                <button className="text-sm font-semibold uppercase tracking-wider hover:text-brand-orange transition-colors flex items-center gap-1">
                  Categories
                  <svg className={`w-4 h-4 transition-transform ${megaMenuOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {megaMenuOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 animate-slide-down">
                    <div className="bg-brand-white border border-brand-gray-200 rounded-xl shadow-2xl p-7 min-w-[680px]">
                      <div className="grid grid-cols-3 gap-6">
                        <div>
                          <h3 className="text-xs font-bold uppercase tracking-widest text-brand-gray-400 mb-3">
                            Women&rsquo;s Dresses (600+)
                          </h3>
                          <div className="space-y-1.5">
                            {dressCategories.map((cat) => (
                              <Link
                                key={cat}
                                to={`/shop?collection=Women&category=${encodeURIComponent(cat)}`}
                                className="block py-1.5 px-2 rounded-lg text-sm font-medium hover:bg-brand-gray-100 hover:text-brand-orange transition-colors"
                                onClick={() => setMegaMenuOpen(false)}
                              >
                                {cat}
                              </Link>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h3 className="text-xs font-bold uppercase tracking-widest text-brand-gray-400 mb-3">
                            All Categories
                          </h3>
                          <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
                            {categories
                              .filter((c) => !dressCategories.includes(c))
                              .map((cat) => (
                                <Link
                                  key={cat}
                                  to={`/shop?category=${encodeURIComponent(cat)}`}
                                  className="block py-1.5 px-2 rounded-lg text-sm font-medium hover:bg-brand-gray-100 hover:text-brand-orange transition-colors"
                                  onClick={() => setMegaMenuOpen(false)}
                                >
                                  {cat}
                                </Link>
                              ))}
                          </div>
                        </div>

                        <div>
                          <h3 className="text-xs font-bold uppercase tracking-widest text-brand-gray-400 mb-3">
                            Collections
                          </h3>
                          <Link
                            to="/shop?collection=Women"
                            className="block p-3 rounded-lg hover:bg-brand-gray-100 transition-colors"
                            onClick={() => setMegaMenuOpen(false)}
                          >
                            <p className="font-semibold text-sm">Women&rsquo;s Collection</p>
                            <p className="text-xs text-brand-gray-500">1,100+ dresses &amp; fits</p>
                          </Link>
                          <Link
                            to="/shop?collection=Men"
                            className="block p-3 rounded-lg hover:bg-brand-gray-100 transition-colors"
                            onClick={() => setMegaMenuOpen(false)}
                          >
                            <p className="font-semibold text-sm">Men&rsquo;s Streetwear</p>
                            <p className="text-xs text-brand-gray-500">1,000+ tees, hoodies &amp; kicks</p>
                          </Link>
                          <Link
                            to="/shop?sale=true"
                            className="block p-3 rounded-lg hover:bg-brand-gray-100 transition-colors text-brand-orange"
                            onClick={() => setMegaMenuOpen(false)}
                          >
                            <p className="font-semibold text-sm">Flash Sale</p>
                            <p className="text-xs opacity-80">Up to 30% off in INR</p>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              {isAdmin && (
                <Link to="/admin" className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-brand-neon text-brand-black rounded-full">
                  Admin
                </Link>
              )}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-1 md:gap-2.5">
              {/* Search */}
              <div ref={searchRef} className="relative">
                <button
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="p-2 hover:text-brand-orange transition-colors"
                  aria-label="Search"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>

                {searchOpen && (
                  <div className="absolute right-0 top-full mt-2 w-80 md:w-96 bg-brand-white border border-brand-gray-200 rounded-xl shadow-2xl animate-slide-down overflow-hidden">
                    <form onSubmit={handleSearch} className="p-3">
                      <input
                        type="search"
                        placeholder="Search dresses, hoodies, sneakers..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="form-input text-sm"
                        autoFocus
                        aria-label="Search products"
                      />
                    </form>
                    {suggestions.length > 0 && (
                      <ul className="border-t border-brand-gray-100 max-h-72 overflow-y-auto">
                        {suggestions.map((p) => (
                          <li key={p.id}>
                            <Link
                              to={`/product/${p.slug}`}
                              className="flex items-center gap-3 px-4 py-3 hover:bg-brand-gray-100 transition-colors"
                              onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                            >
                              <img src={p.images[0]} alt={p.name} className="w-10 h-10 object-cover rounded" loading="lazy" />
                              <div>
                                <p className="text-sm font-medium line-clamp-1">{p.name}</p>
                                <p className="text-xs text-brand-gray-500">
                                  {p.collection} • {p.category} — {formatINR(p.price)}
                                </p>
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                    {searchQuery.length >= 2 && suggestions.length === 0 && (
                      <p className="px-4 py-3 text-sm text-brand-gray-500 border-t border-brand-gray-100">
                        No results for &ldquo;{searchQuery}&rdquo;
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Favorites */}
              <Link
                to="/favorites"
                className="p-2 hover:text-brand-orange transition-colors relative hidden md:block"
                aria-label={`Favorites (${wishlist.length} items)`}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-brand-orange text-white text-[10px] font-bold rounded-full flex items-center justify-center min-w-[18px] h-[18px]">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link to="/cart" className="p-2 hover:text-brand-orange transition-colors relative" aria-label={`Cart (${cartCount} items)`}>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-brand-orange text-white text-[10px] font-bold rounded-full flex items-center justify-center min-w-[18px] h-[18px]">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Login / Account */}
              <Link
                to={user ? '/account' : '/login'}
                className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-brand-gray-200 text-xs font-semibold hover:border-brand-black transition-colors"
                aria-label={user ? 'Account' : 'Login'}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>{user ? user.name.split(' ')[0] : 'Login'}</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <>
          <div className="overlay" onClick={() => setMobileMenuOpen(false)} />
          <div className="fixed top-0 left-0 w-4/5 max-w-sm h-full bg-brand-white z-50 animate-slide-down overflow-y-auto">
            <div className="flex items-center justify-between p-5 border-b border-brand-gray-200">
              <span className="font-heading font-extrabold text-xl">WEARVIBE</span>
              <button onClick={() => setMobileMenuOpen(false)} aria-label="Close menu" className="p-2">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="p-5 space-y-1" aria-label="Mobile navigation">
              <Link to="/shop" onClick={() => setMobileMenuOpen(false)} className="block py-2.5 text-base font-semibold hover:text-brand-orange">
                Shop All (2,200+)
              </Link>
              <Link to="/shop?collection=Women" onClick={() => setMobileMenuOpen(false)} className="block py-2.5 text-base font-semibold hover:text-brand-orange">
                Women&rsquo;s Collection (1,100+)
              </Link>
              <Link to="/shop?dressesOnly=true" onClick={() => setMobileMenuOpen(false)} className="block py-2.5 text-base font-semibold text-brand-orange">
                Dresses (600+)
              </Link>
              {dressCategories.map((cat) => (
                <Link
                  key={cat}
                  to={`/shop?collection=Women&category=${encodeURIComponent(cat)}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 pl-4 text-sm text-brand-gray-600 hover:text-brand-orange"
                >
                  {cat}
                </Link>
              ))}
              <div className="border-t border-brand-gray-200 my-4" />
              <Link to="/favorites" onClick={() => setMobileMenuOpen(false)} className="block py-2.5 font-semibold hover:text-brand-orange">
                Favorites ({wishlist.length})
              </Link>
              <Link to={user ? '/account' : '/login'} onClick={() => setMobileMenuOpen(false)} className="block py-2.5 font-semibold hover:text-brand-orange">
                {user ? `Account (${user.name})` : 'Login / Register'}
              </Link>
              {isAdmin && (
                <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="block py-2.5 font-semibold text-brand-orange">
                  Admin Panel
                </Link>
              )}
            </nav>
          </div>
        </>
      )}
    </>
  );
}
