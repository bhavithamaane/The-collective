import React, { useState } from 'react';
import { NavLink, Outlet, Navigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  BarChart3,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { Logo } from '../common/Logo';

const ADMIN_LINKS = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Products & Inventory', to: '/admin/products', icon: Package },
  { label: 'Customer Orders', to: '/admin/orders', icon: ShoppingCart },
  { label: 'Sales Analytics', to: '/admin/analytics', icon: BarChart3 },
];

export function AdminLayout() {
  const { adminUser, logoutAdmin } = useAdmin();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!adminUser) {
    return <Navigate to="/admin/login" replace />;
  }

  const NavItems = (
    <nav className="flex-1 px-4 py-6 space-y-1.5">
      {ADMIN_LINKS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 text-xs tracking-[0.12em] uppercase font-medium transition-colors ${
                isActive
                  ? 'bg-[#E6DEC8] text-[#111111]'
                  : 'text-neutral-300 hover:bg-neutral-900 hover:text-white'
              }`
            }
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span>{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#F5F2EC] text-[#111111] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-68 bg-[#111111] text-white flex-col shrink-0 border-r border-neutral-800">
        <div className="p-6 border-b border-neutral-800">
          <Logo to="/admin" dark compact />
          <span className="inline-block mt-3 text-[10px] tracking-[0.26em] uppercase text-[#E6DEC8] bg-neutral-900 border border-neutral-800 px-2.5 py-1">
            Admin Workspace
          </span>
        </div>

        {NavItems}

        <div className="p-5 border-t border-neutral-800 space-y-3">
          <Link
            to="/"
            className="flex items-center justify-between px-3.5 py-2.5 border border-neutral-700 hover:border-[#E6DEC8] text-xs text-neutral-300 hover:text-white transition-colors"
          >
            <span>View Storefront</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={logoutAdmin}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs text-neutral-400 hover:text-white hover:bg-neutral-900 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out ({adminUser.name})</span>
          </button>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-[#E6DEC8] px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 text-[#111111] cursor-pointer"
              aria-label="Open admin menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-[11px] tracking-[0.22em] uppercase text-[#73706A] font-medium">
              THE COLLECTIVE SHOP · Studio Operations
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-block text-[11px] text-[#73706A]">
              Preview Mode · Ready for Supabase
            </span>
            <div className="w-8 h-8 bg-[#111111] text-[#E6DEC8] text-xs font-semibold flex items-center justify-center">
              AD
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-[1400px] w-full mx-auto">
          <Outlet />
        </main>
      </div>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 bg-[#111111] text-white flex flex-col h-full">
            <div className="p-5 border-b border-neutral-800 flex items-center justify-between">
              <Logo to="/admin" dark compact />
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="p-1 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {NavItems}
            <div className="p-5 border-t border-neutral-800 space-y-2">
              <Link
                to="/"
                className="flex items-center justify-between px-3.5 py-2.5 border border-neutral-700 text-xs text-neutral-300"
              >
                <span>View Storefront</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={logoutAdmin}
                className="w-full flex items-center gap-2 px-3.5 py-2.5 text-xs text-neutral-400 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
