import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';

const TRENDING_QUERIES = ['Harrington', 'Overshirt', 'Boxy Tee', 'Selvedge', 'Pleated Trousers'];

export function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen, activeProducts } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? activeProducts
        .filter(
          (p) =>
            p.name.toLowerCase().includes(trimmed) ||
            p.category.toLowerCase().includes(trimmed) ||
            p.description.toLowerCase().includes(trimmed)
        )
        .slice(0, 6)
    : activeProducts.filter((p) => p.isTrending).slice(0, 4);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSearchOpen(false);
    navigate(`/shop${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        onClick={() => setIsSearchOpen(false)}
      />
      <div className="relative z-10 bg-[#FAF8F5] border-b border-[#E6DEC8] shadow-2xl px-4 sm:px-8 py-6 sm:py-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between gap-4 border-b border-[#111111] pb-3">
            <form onSubmit={handleSubmit} className="flex items-center gap-3 flex-1">
              <Search className="w-5 h-5 text-[#111111]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search jackets, boxy tees, selvedge denim..."
                className="w-full bg-transparent text-base sm:text-lg text-[#111111] placeholder:text-[#73706A] focus:outline-none"
              />
            </form>
            <button
              type="button"
              onClick={() => setIsSearchOpen(false)}
              className="p-2 text-[#111111] hover:opacity-70 cursor-pointer"
              aria-label="Close search"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#73706A] mr-2">
              Trending:
            </span>
            {TRENDING_QUERIES.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => {
                  setIsSearchOpen(false);
                  navigate(`/shop?q=${encodeURIComponent(tag)}`);
                }}
                className="px-3 py-1 bg-[#F2EDE4] hover:bg-[#111111] hover:text-white text-xs text-[#111111] transition-colors cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="mt-7">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[11px] tracking-[0.22em] uppercase text-[#73706A] font-medium">
                {trimmed ? `Results for "${query}"` : 'Trending Now'}
              </h3>
              <Link
                to={`/shop${trimmed ? `?q=${encodeURIComponent(query)}` : ''}`}
                onClick={() => setIsSearchOpen(false)}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-medium text-[#111111] hover:opacity-70"
              >
                View All <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {matches.length === 0 ? (
              <p className="py-8 text-sm text-[#73706A]">
                No pieces matched "{query}". Try searching by category like Jackets, Shirts, or Trousers.
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {matches.map((p) => (
                  <Link
                    key={p.id}
                    to={`/product/${p.id}`}
                    onClick={() => setIsSearchOpen(false)}
                    className="group flex flex-col gap-2"
                  >
                    <div className="aspect-[3/4] bg-[#F2EDE4] overflow-hidden">
                      <img
                        src={p.images?.[0]}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="text-xs font-medium text-[#111111] line-clamp-1">
                      {p.name}
                    </div>
                    <div className="text-xs text-[#73706A]">{formatPrice(p.sellingPrice)}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
