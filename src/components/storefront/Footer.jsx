import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Logo } from '../common/Logo';
import { useStore } from '../../context/StoreContext';

export function Footer() {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast('Welcome to The Collective Atelier journal.');
    setEmail('');
  };

  return (
    <footer className="bg-[#111111] text-[#FAF8F5] border-t border-[#222220]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Logo dark />
            <p className="text-xs leading-relaxed text-neutral-400 max-w-sm">
              Architectural menswear engineered in timeless black, chalk white, and warm
              travertine tones. Designed for modern men who value proportion, fabric weight,
              and everyday accessibility.
            </p>
            <form onSubmit={handleSubscribe} className="pt-2 max-w-sm">
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#E6DEC8] mb-2.5">
                Join the Atelier List
              </p>
              <div className="flex border-b border-neutral-700 focus-within:border-[#E6DEC8] transition-colors pb-1.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-transparent text-xs text-white placeholder:text-neutral-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="text-[#E6DEC8] hover:text-white px-2 cursor-pointer"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[11px] tracking-[0.22em] uppercase text-[#E6DEC8] font-medium">
              Shop
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li><Link to="/shop" className="hover:text-white transition-colors">Shop All</Link></li>
              <li><Link to="/shop?filter=new-arrivals" className="hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link to="/shop?category=T-shirts" className="hover:text-white transition-colors">T-shirts</Link></li>
              <li><Link to="/shop?category=Shirts" className="hover:text-white transition-colors">Shirts</Link></li>
              <li><Link to="/shop?category=Jeans" className="hover:text-white transition-colors">Jeans</Link></li>
              <li><Link to="/shop?category=Trousers" className="hover:text-white transition-colors">Trousers</Link></li>
              <li><Link to="/shop?category=Jackets" className="hover:text-white transition-colors">Jackets</Link></li>
            </ul>
          </div>

          {/* Client Services */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[11px] tracking-[0.22em] uppercase text-[#E6DEC8] font-medium">
              Client Services
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li><Link to="/account" className="hover:text-white transition-colors">Sign In / Register</Link></li>
              <li><Link to="/orders" className="hover:text-white transition-colors">Order History</Link></li>
              <li><Link to="/wishlist" className="hover:text-white transition-colors">Saved Wishlist</Link></li>
              <li><Link to="/checkout" className="hover:text-white transition-colors">Checkout & Delivery</Link></li>
            </ul>
          </div>

          {/* House & Studio */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[11px] tracking-[0.22em] uppercase text-[#E6DEC8] font-medium">
              The House
            </h4>
            <ul className="space-y-2.5 text-xs text-neutral-400">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Studio</Link></li>
              <li className="pt-2">
                <Link
                  to="/admin/login"
                  className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] uppercase text-[#E6DEC8] hover:text-white border border-neutral-800 hover:border-neutral-600 px-3 py-1.5 transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
          <p>© {new Date().getFullYear()} THE COLLECTIVE SHOP. All rights reserved.</p>
          <p className="tracking-[0.16em] uppercase">
            Cash on Delivery Active · Online Payments Coming Soon
          </p>
        </div>
      </div>
    </footer>
  );
}
