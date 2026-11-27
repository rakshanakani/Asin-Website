/**
 * WearVibe — Shop / Product Listing Page
 * Supports 2,200+ products across Women's, Dresses, and Men's Streetwear in INR.
 */
import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import products, { categories, dressCategories, collections, allColors } from '../data/products';
import ProductCard from '../components/ui/ProductCard';
import QuickView from '../components/ui/QuickView';

const PRODUCTS_PER_PAGE = 16;

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const selectedCollection = searchParams.get('collection') || 'All';
  const dressesOnly = searchParams.get('dressesOnly') === 'true';
  const selectedCategories = searchParams.get('category')
    ? searchParams.get('category').split(',')
    : [];
  const selectedColors = searchParams.get('color')
    ? searchParams.get('color').split(',')
    : [];
  const selectedSizes = searchParams.get('size')
    ? searchParams.get('size').split(',')
    : [];
  const sortBy = searchParams.get('sort') || 'newest';
  const searchQuery = searchParams.get('q') || '';
  const showSale = searchParams.get('sale') === 'true';
  const minPrice = parseFloat(searchParams.get('minPrice')) || 0;
  const maxPrice = parseFloat(searchParams.get('maxPrice')) || 99999;
  const currentPage = parseInt(searchParams.get('page')) || 1;

  const updateParam = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (!value || value === 'All' || (Array.isArray(value) && value.length === 0)) {
      params.delete(key);
    } else {
      params.set(key, Array.isArray(value) ? value.join(',') : value);
    }
    params.delete('page');
    setSearchParams(params);
  };

  const toggleArrayParam = (key, val) => {
    const current = searchParams.get(key) ? searchParams.get(key).split(',') : [];
    const updated = current.includes(val)
      ? current.filter((v) => v !== val)
      : [...current, val];
    updateParam(key, updated);
  };

  const clearAllFilters = () => setSearchParams({});

  const filtered = useMemo(() => {
    let result = [...products];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.collection.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (selectedCollection && selectedCollection !== 'All') {
      result = result.filter((p) => p.collection === selectedCollection);
    }

    if (dressesOnly) {
      result = result.filter((p) => dressCategories.includes(p.category));
    } else if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category));
    }

    if (selectedColors.length > 0) {
      result = result.filter((p) =>
        p.colors.some((c) => selectedColors.includes(c.name))
      );
    }

    if (selectedSizes.length > 0) {
      result = result.filter((p) =>
        p.sizes.some((s) => selectedSizes.includes(s))
      );
    }

    if (showSale) {
      result = result.filter((p) => p.discount > 0);
    }

    result = result.filter((p) => p.price >= minPrice && p.price <= maxPrice);

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'popularity':
        result.sort((a, b) => b.popularity - a.popularity);
        break;
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return result;
  }, [searchQuery, selectedCollection, dressesOnly, selectedCategories, selectedColors, selectedSizes, sortBy, showSale, minPrice, maxPrice]);

  const totalPages = Math.ceil(filtered.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = filtered.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const setPage = (page) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', page.toString());
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  /* Windowed page numbers so 100+ pages stay clean */
  const pageWindow = useMemo(() => {
    const pages = [];
    const start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, currentPage + 2);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  }, [currentPage, totalPages]);

  const clothingSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const shoeSizes = ['5', '6', '7', '8', '9', '10', '11', '12'];

  const hasActiveFilters =
    selectedCollection !== 'All' ||
    dressesOnly ||
    selectedCategories.length > 0 ||
    selectedColors.length > 0 ||
    selectedSizes.length > 0 ||
    showSale ||
    searchQuery ||
    minPrice > 0 ||
    maxPrice < 99999;

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Collection */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider mb-3">Collection</h3>
        <div className="flex gap-2">
          {collections.map((col) => (
            <button
              key={col}
              onClick={() => updateParam('collection', col)}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                selectedCollection === col
                  ? 'border-brand-black bg-brand-black text-white'
                  : 'border-brand-gray-200 hover:border-brand-black'
              }`}
            >
              {col}
            </button>
          ))}
        </div>
        <button
          onClick={() => updateParam('dressesOnly', dressesOnly ? '' : 'true')}
          className={`mt-2 w-full py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
            dressesOnly
              ? 'border-brand-orange bg-brand-orange text-white'
              : 'border-brand-gray-200 hover:border-brand-orange text-brand-orange'
          }`}
        >
          ✨ Dresses Only (620+)
        </button>
      </div>

      {/* Categories */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider mb-3">Category</h3>
        <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat)}
                onChange={() => toggleArrayParam('category', cat)}
                className="w-4 h-4 rounded border-brand-gray-300 text-brand-black focus:ring-brand-black"
              />
              <span className="text-sm text-brand-gray-600 group-hover:text-brand-black transition-colors">
                {cat}
              </span>
              <span className="text-xs text-brand-gray-400 ml-auto">
                ({products.filter((p) => p.category === cat).length})
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider mb-3">Size</h3>
        <div className="flex flex-wrap gap-2 mb-3">
          {clothingSizes.map((size) => (
            <button
              key={size}
              onClick={() => toggleArrayParam('size', size)}
              className={`min-w-[36px] h-9 px-2 border rounded text-xs font-medium transition-all ${
                selectedSizes.includes(size)
                  ? 'border-brand-black bg-brand-black text-white'
                  : 'border-brand-gray-200 hover:border-brand-black'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
        <p className="text-xs text-brand-gray-500 mb-2">Footwear</p>
        <div className="flex flex-wrap gap-2">
          {shoeSizes.map((size) => (
            <button
              key={size}
              onClick={() => toggleArrayParam('size', size)}
              className={`min-w-[36px] h-9 px-2 border rounded text-xs font-medium transition-all ${
                selectedSizes.includes(size)
                  ? 'border-brand-black bg-brand-black text-white'
                  : 'border-brand-gray-200 hover:border-brand-black'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider mb-3">Color</h3>
        <div className="flex flex-wrap gap-2">
          {allColors.map((color) => (
            <button
              key={color}
              onClick={() => toggleArrayParam('color', color)}
              className={`px-3 py-1.5 border rounded-full text-xs font-medium transition-all ${
                selectedColors.includes(color)
                  ? 'border-brand-black bg-brand-black text-white'
                  : 'border-brand-gray-200 hover:border-brand-black'
              }`}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      {/* Price range in INR */}
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider mb-3">Price Range (₹)</h3>
        <div className="flex gap-2 items-center">
          <input
            type="number"
            placeholder="₹ Min"
            value={minPrice || ''}
            onChange={(e) => updateParam('minPrice', e.target.value)}
            className="form-input w-24 text-sm py-2"
            min="0"
          />
          <span className="text-brand-gray-400">—</span>
          <input
            type="number"
            placeholder="₹ Max"
            value={maxPrice < 99999 ? maxPrice : ''}
            onChange={(e) => updateParam('maxPrice', e.target.value || '99999')}
            className="form-input w-24 text-sm py-2"
            min="0"
          />
        </div>
      </div>

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={showSale}
          onChange={() => updateParam('sale', showSale ? '' : 'true')}
          className="w-4 h-4 rounded border-brand-gray-300 text-brand-orange focus:ring-brand-orange"
        />
        <span className="text-sm font-medium text-brand-orange">On Sale Only</span>
      </label>

      {hasActiveFilters && (
        <button
          onClick={clearAllFilters}
          className="text-sm text-brand-gray-500 underline underline-offset-4 hover:text-brand-black transition-colors"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="section-container py-8 md:py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="section-title">
            {searchQuery
              ? `Results for "${searchQuery}"`
              : dressesOnly
              ? 'Dresses Collection'
              : selectedCategories.length === 1
              ? selectedCategories[0]
              : selectedCollection !== 'All'
              ? `${selectedCollection}'s Collection`
              : showSale
              ? 'Flash Sale'
              : 'Shop All'}
          </h1>
          <p className="text-brand-gray-500 text-sm mt-1">
            Showing {filtered.length.toLocaleString('en-IN')} product{filtered.length !== 1 ? 's' : ''}
            {totalPages > 1 ? ` • Page ${currentPage} of ${totalPages}` : ''}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setFiltersOpen(true)}
            className="md:hidden btn-secondary text-xs py-2 px-4"
          >
            Filters
          </button>

          <select
            value={sortBy}
            onChange={(e) => updateParam('sort', e.target.value)}
            className="form-input text-sm py-2 w-auto"
            aria-label="Sort products"
          >
            <option value="newest">Newest</option>
            <option value="popularity">Most Popular</option>
            <option value="price-low">Price: Low to High (₹)</option>
            <option value="price-high">Price: High to Low (₹)</option>
          </select>
        </div>
      </div>

      <div className="flex gap-8">
        <aside className="hidden md:block w-64 flex-shrink-0">
          <div className="sticky top-28 bg-brand-white/90 backdrop-blur-sm p-4 rounded-2xl border border-brand-gray-100">
            <FilterContent />
          </div>
        </aside>

        {filtersOpen && (
          <>
            <div className="overlay md:hidden" onClick={() => setFiltersOpen(false)} />
            <div className="fixed top-0 right-0 w-4/5 max-w-sm h-full bg-brand-white z-50 overflow-y-auto md:hidden animate-slide-down">
              <div className="flex items-center justify-between p-5 border-b border-brand-gray-200">
                <h2 className="font-heading font-bold text-lg">Filters</h2>
                <button onClick={() => setFiltersOpen(false)} aria-label="Close filters" className="p-2">
                  ✕
                </button>
              </div>
              <div className="p-5">
                <FilterContent />
              </div>
            </div>
          </>
        )}

        <div className="flex-1">
          {paginatedProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
                {paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex flex-wrap items-center justify-center gap-2 mt-12">
                  <button
                    onClick={() => setPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-3 py-2 border border-brand-gray-200 rounded-lg text-sm disabled:opacity-30 hover:border-brand-black"
                  >
                    ← Prev
                  </button>
                  {pageWindow[0] > 1 && (
                    <>
                      <button onClick={() => setPage(1)} className="w-10 h-10 rounded-lg text-sm border border-brand-gray-200">1</button>
                      <span className="px-1 text-brand-gray-400">...</span>
                    </>
                  )}
                  {pageWindow.map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${
                        currentPage === p
                          ? 'bg-brand-black text-white'
                          : 'border border-brand-gray-200 hover:border-brand-black'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                  {pageWindow[pageWindow.length - 1] < totalPages && (
                    <>
                      <span className="px-1 text-brand-gray-400">...</span>
                      <button onClick={() => setPage(totalPages)} className="px-3 h-10 rounded-lg text-sm border border-brand-gray-200">
                        {totalPages}
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => setPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-3 py-2 border border-brand-gray-200 rounded-lg text-sm disabled:opacity-30 hover:border-brand-black"
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20">
              <h3 className="font-heading text-xl font-bold mt-4">No products found</h3>
              <p className="text-brand-gray-500 mt-2 text-sm">Try adjusting your filters or search terms.</p>
              <button onClick={clearAllFilters} className="btn-primary mt-6">
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>

      <QuickView
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
