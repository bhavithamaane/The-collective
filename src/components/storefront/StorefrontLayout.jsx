import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { CartDrawer } from './CartDrawer';
import { SearchOverlay } from './SearchOverlay';
import { Toast } from '../common/Toast';
import { useStore } from '../../context/StoreContext';

export function StorefrontLayout() {
  const { pathname } = useLocation();
  const { refreshProducts } = useStore();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Sync catalog changes made in the Admin portal when returning to storefront
  useEffect(() => {
    refreshProducts();
  }, [pathname, refreshProducts]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#111111]">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <Toast />
    </div>
  );
}
