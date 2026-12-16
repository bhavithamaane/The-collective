import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../../components/common/ProductCard';
import { CATEGORIES, ALL_SIZES, formatPrice } from '../../utils/formatters';

export function ShopPage() {
  const { activeProducts } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const urlCategory = searchParams.get('category') || 'All';
  const urlFilter = searchParams.get('filter') || '';
  const urlQuery = searchParams.get('q') || '';

  const [selectedCategory, setSelectedCategory] = useState(urlCategory);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColour, setSelectedColour] = useState('');
  const [maxPrice, setMaxPrice] = useState(10000);
  const [sortBy, setSortBy] = useState('featured');
  const [searchInput, setSearchInput] = useState(urlQuery);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(urlCategory);
  }, [urlCategory]);

  useEffect(() => {
    setSearchInput(urlQuery);
  }, [urlQuery]);

  const availableColours = useMemo(() => {
    const map = new Map();
    activeProducts.forEach((p) => {
      (p.colours || []).forEach((c) => {
        if (!map.has(c.name)) map.set(c.name, c.hex);
      });
    });
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [activeProducts]);

  const filteredProducts = useMemo(() => {
    let list = [...activeProducts];

    if (urlFilter === 'new-arrivals') {
      list = list.filter((p) => p.isNewArrival);
    } else if (urlFilter === 'trending') {
      list = list.filter((p) => p.isTrending);
    } else if (urlFilter === 'best-sellers') {
      list = list.filter((p) => p.isBestSeller);
    }

    if (selectedCategory && selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (selectedSize) {
      list = list.filter((p) => (p.sizes || []).includes(selectedSize));
    }

    if (selectedColour) {
      list = list.filter((p) =>
        (p.colours || []).some((c) => c.name === selectedColour)
      );
    }

    if (maxPrice < 10000) {
      list = list.filter((p) => p.sellingPrice <= maxPrice);
    }

    const q = searchInput.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.sellingPrice - b.sellingPrice);
        break;
      case 'price-desc':
        list.sort((a, b) => b.sellingPrice - a.sellingPrice);
        break;
      case 'newest':
        list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'discount':
        list.sort(
          (a, b) =>
            (b.originalPrice - b.sellingPrice) / (b.originalPrice || 1) -
            (a.originalPrice - a.sellingPrice) / (a.originalPrice || 1)
        );
        break;
      default:
        break;
    }

    return list;
  }, [
    activeProducts,
    urlFilter,
    selectedCategory,
    selectedSize,
    selectedColour,
    maxPrice,
    searchInput,
    sortBy,
  ]);

  const clearAllFilters = () => {
    setSelectedCategory('All');
    setSelectedSize('');
    setSelectedColour('');
    setMaxPrice(10000);
    setSearchInput('');
    setSortBy('featured');
    setSearchParams({});
  };

  const pageTitle =
    urlFilter === 'new-arrivals'
      ? 'New Arrivals'
      : urlFilter === 'trending'
        ? 'Trending Now'
        : urlFilter === 'best-sellers'
          ? 'Best Sellers'
          : selectedCategory !== 'All'
            ? selectedCategory
            : 'All Menswear';

  const FilterPanel = (
    <div className="space-y-8">
      {/* Search inside Shop */}
      <div>
        <h3 className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#111111] mb-3">
          Search
        </h3>
        <div className="flex items-center border border-[#C7BFB0] bg-white px-3 py-2">
          <Search className="w-3.5 h-3.5 text-[#73706A] mr-2" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Keyword..."
            className="w-full text-xs focus:outline-none bg-transparent"
          />
          {searchInput && (
            <button
              type="button"
              onClick={() => setSearchInput('')}
              className="text-[#73706A] hover:text-[#111111] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category */}
      <div>
        <h3 className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#111111] mb-3">
          Category
        </h3>
        <div className="flex flex-col gap-1.5">
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                const next = new URLSearchParams(searchParams);
                if (cat === 'All') next.delete('category');
                else next.set('category', cat);
                setSearchParams(next);
              }}
              className={`text-left py-1.5 px-2.5 text-xs transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#111111] text-white font-medium'
                  : 'text-[#222220] hover:bg-[#F2EDE4]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <h3 className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#111111] mb-3">
          Size
        </h3>
        <div className="grid grid-cols-3 gap-1.5">
          {ALL_SIZES.map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => setSelectedSize((prev) => (prev === sz ? '' : sz))}
              className={`py-2 text-xs font-medium border transition-colors cursor-pointer ${
                selectedSize === sz
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-white text-[#111111] border-[#E6DEC8] hover:border-[#111111]'
              }`}
            >
              {sz}
            </button>
          ))}
        </div>
      </div>

      {/* Colour */}
      <div>
        <h3 className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#111111] mb-3">
          Colour
        </h3>
        <div className="flex flex-wrap gap-2">
          {availableColours.map((col) => {
            const active = selectedColour === col.name;
            return (
              <button
                key={col.name}
                type="button"
                onClick={() =>
                  setSelectedColour((prev) => (prev === col.name ? '' : col.name))
                }
                title={col.name}
                className={`inline-flex items-center gap-2 px-2.5 py-1.5 border text-[11px] transition-colors cursor-pointer ${
                  active
                    ? 'border-[#111111] bg-[#111111] text-white'
                    : 'border-[#E6DEC8] bg-white text-[#111111] hover:border-[#111111]'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full border border-black/20"
                  style={{ backgroundColor: col.hex }}
                />
                {col.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Max Price */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-[11px] tracking-[0.2em] uppercase font-semibold text-[#111111]">
            Max Price
          </h3>
          <span className="text-xs font-medium text-[#111111]">
            {maxPrice >= 10000 ? 'Any' : formatPrice(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min="1000"
          max="10000"
          step="500"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#111111] cursor-pointer"
        />
      </div>

      <button
        type="button"
        onClick={clearAllFilters}
        className="w-full py-2.5 border border-[#111111] text-[11px] tracking-[0.18em] uppercase font-medium hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
      >
        Reset Filters
      </button>
    </div>
  );

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
      {/* Page Header */}
      <div className="border-b border-[#E6DEC8] pb-8 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-[0.28em] uppercase text-[#73706A] mb-2">
            THE COLLECTIVE SHOP · CATALOG
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#111111]">
            {pageTitle}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 border border-[#111111] text-xs tracking-[0.16em] uppercase font-medium cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filters
          </button>

          <div className="flex items-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#73706A]">
              Sort:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-[#C7BFB0] bg-white px-3 py-2 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="discount">Biggest Savings</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:block lg:col-span-3">{FilterPanel}</aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          <div className="flex items-center justify-between mb-6 text-xs text-[#73706A]">
            <span>
              Showing <strong className="text-[#111111]">{filteredProducts.length}</strong>{' '}
              {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            </span>
            {(selectedCategory !== 'All' || selectedSize || selectedColour || searchInput || urlFilter) && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="underline hover:text-[#111111] cursor-pointer"
              >
                Clear active filters
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-[#E6DEC8] py-16 px-6 text-center">
              <p className="font-editorial text-3xl text-[#111111] mb-2">
                No pieces match your filters
              </p>
              <p className="text-xs text-[#73706A] mb-6">
                Try clearing a size, colour, or keyword filter to view the full collection.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="px-6 py-3 bg-[#111111] text-white text-xs tracking-[0.2em] uppercase cursor-pointer"
              >
                View All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-[85vw] bg-[#FAF8F5] h-full p-6 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#E6DEC8] mb-6">
              <h2 className="text-xs tracking-[0.22em] uppercase font-semibold">
                Filter Collection
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {FilterPanel}
          </div>
        </div>
      )}
    </div>
  );
}
