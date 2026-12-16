import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';
import { Logo } from '../common/Logo';
import { useStore } from '../../context/StoreContext';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Shop All', to: '/shop' },
  { label: 'New Arrivals', to: '/shop?filter=new-arrivals' },
  { label: 'T-shirts', to: '/shop?category=T-shirts' },
  { label: 'Shirts', to: '/shop?category=Shirts' },
  { label: 'Jeans', to: '/shop?category=Jeans' },
  { label: 'Trousers', to: '/shop?category=Trousers' },
  { label: 'Jackets', to: '/shop?category=Jackets' },
];

export function Navbar() {
  const {
    cartCount,
    wishlist,
    customer,
    setIsCartOpen,
    setIsSearchOpen,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inlineQuery, setInlineQuery] = useState('');
  const navigate = useNavigate();

  const handleInlineSearch = (e) => {
    e.preventDefault();
    const trimmed = inlineQuery.trim();
    if (!trimmed) {
      setIsSearchOpen(true);
      return;
    }
    navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    setInlineQuery('');
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E6DEC8]">
      {/* Announcement Bar */}
      <div className="bg-[#111111] text-[#E6DEC8] text-[10px] sm:text-[11px] tracking-[0.22em] uppercase py-2 px-4 text-center">
        Complimentary Express Delivery on Orders Above ₹2,499 · Cash on Delivery Available
      </div>

      {/* Main Header Row */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Mobile Menu Trigger + Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            className="xl:hidden p-1.5 text-[#111111] hover:opacity-70 cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
          <Logo />
        </div>

        {/* Desktop Primary Navigation */}
        <nav className="hidden xl:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className="text-[11px] tracking-[0.16em] uppercase font-medium text-[#222220] hover:text-[#111111] relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#111111] hover:after:w-full after:transition-all after:duration-300 whitespace-nowrap"
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Utility Actions + Search Bar */}
        <div className="flex items-center gap-2 sm:gap-4">
          <form
            onSubmit={handleInlineSearch}
            className="hidden md:flex items-center border-b border-[#C7BFB0] focus-within:border-[#111111] transition-colors pb-1 w-44 lg:w-52"
          >
            <Search className="w-3.5 h-3.5 text-[#73706A] mr-2 shrink-0" />
            <input
              type="text"
              value={inlineQuery}
              onChange={(e) => setInlineQuery(e.target.value)}
              placeholder="Search pieces..."
              className="w-full bg-transparent text-xs text-[#111111] placeholder:text-[#73706A] focus:outline-none"
            />
          </form>

          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Open search"
            className="md:hidden p-2 text-[#111111] hover:opacity-70 cursor-pointer"
          >
            <Search className="w-5 h-5" />
          </button>

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative p-2 text-[#111111] hover:opacity-70 transition-opacity"
          >
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-0.5 w-4 h-4 rounded-full bg-[#111111] text-white text-[9px] font-semibold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link
            to={customer ? '/orders' : '/account'}
            aria-label={customer ? 'Account & Orders' : 'Sign In'}
            className="p-2 text-[#111111] hover:opacity-70 transition-opacity flex items-center gap-1.5"
          >
            <User className="w-5 h-5" />
            {customer && (
              <span className="hidden lg:inline text-[11px] uppercase tracking-[0.14em] font-medium">
                {customer.name.split(' ')[0]}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Shopping Bag"
            className="relative p-2 text-[#111111] hover:opacity-70 transition-opacity cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-0.5 w-4 h-4 rounded-full bg-[#111111] text-[#E6DEC8] text-[9px] font-semibold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-[#FAF8F5] h-full flex flex-col justify-between p-6 overflow-y-auto shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#E6DEC8]">
                <Logo compact />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-[#111111] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-6 flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-3 px-2 text-xs tracking-[0.18em] uppercase font-medium text-[#111111] hover:bg-[#F2EDE4] transition-colors"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4 text-[#73706A]" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[#E6DEC8] flex flex-col gap-3 text-xs tracking-[0.16em] uppercase">
              <Link
                to={customer ? '/orders' : '/account'}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-[#111111] font-medium"
              >
                {customer ? `Account (${customer.name})` : 'Sign In / Register'}
              </Link>
              <Link
                to="/about"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-[#73706A]"
              >
                About Us
              </Link>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-[#73706A]"
              >
                Contact Studio
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
