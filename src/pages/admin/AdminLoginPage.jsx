import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { Logo } from '../../components/common/Logo';

export function AdminLoginPage() {
  const { adminUser, loginAdmin } = useAdmin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (adminUser) {
    navigate('/admin', { replace: true });
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await loginAdmin({ email, password });
      navigate('/admin');
    } catch (err) {
      setError(err.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoAdmin = () => {
    setEmail('admin@collectiveshop.com');
    setPassword('collective-admin-2026');
  };

  return (
    <div className="min-h-screen bg-[#111111] text-[#FAF8F5] flex flex-col justify-between p-6 sm:p-10">
      <div className="flex items-center justify-between">
        <Logo to="/" dark />
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-neutral-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Storefront
        </Link>
      </div>

      <div className="max-w-md w-full mx-auto bg-[#1A1A18] border border-neutral-800 p-7 sm:p-10 my-10">
        <div className="flex items-center gap-2 text-[#E6DEC8] text-[10px] tracking-[0.26em] uppercase mb-3">
          <ShieldCheck className="w-4 h-4" />
          Restricted Studio Portal
        </div>
        <h1 className="font-editorial text-3xl sm:text-4xl text-white mb-2">
          Admin Console Sign In
        </h1>
        <p className="text-xs text-neutral-400 mb-7">
          Manage inventory, pricing, customer orders, and studio analytics.
        </p>

        {error && (
          <div className="mb-5 p-3 bg-red-950/60 border border-red-800 text-red-200 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[10px] uppercase tracking-[0.18em] text-neutral-400 mb-1.5">
              Administrator Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@collectiveshop.com"
              className="w-full bg-[#111111] border border-neutral-700 focus:border-[#E6DEC8] px-3.5 py-2.5 text-xs text-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.18em] text-neutral-400 mb-1.5">
              Passkey
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-[#111111] border border-neutral-700 focus:border-[#E6DEC8] px-3.5 py-2.5 text-xs text-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-[#E6DEC8] hover:bg-white text-[#111111] text-xs tracking-[0.22em] uppercase font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {loading ? 'Verifying...' : 'Enter Admin Dashboard'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 p-4 bg-[#111111] border border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-[11px]">
            <p className="text-[#E6DEC8] font-medium uppercase tracking-[0.14em] mb-0.5">
              Preview Credentials
            </p>
            <p className="text-neutral-400">admin@collectiveshop.com</p>
            <p className="text-neutral-500">collective-admin-2026</p>
          </div>
          <button
            type="button"
            onClick={fillDemoAdmin}
            className="px-3 py-2 border border-neutral-700 hover:border-[#E6DEC8] text-[10px] tracking-[0.16em] uppercase text-white cursor-pointer shrink-0"
          >
            Fill Credentials
          </button>
        </div>
      </div>

      <p className="text-center text-[11px] text-neutral-500">
        Separate administrative authentication · Stage 2 connects to Supabase Auth RBAC
      </p>
    </div>
  );
}
