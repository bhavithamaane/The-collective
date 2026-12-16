import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export function AuthPage() {
  const { customer, loginCustomer, registerCustomer } = useStore();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (customer) {
    navigate('/orders', { replace: true });
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        await loginCustomer({ email: form.email, password: form.password });
      } else {
        await registerCustomer(form);
      }
      navigate('/orders');
    } catch (err) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = () => {
    setMode('login');
    setForm((prev) => ({
      ...prev,
      email: 'aarav@collective.demo',
      password: 'password123',
    }));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="grid grid-cols-1 md:grid-cols-12 bg-white border border-[#E6DEC8] overflow-hidden">
        {/* Editorial Left Image */}
        <div className="md:col-span-5 relative min-h-[260px] bg-[#111111]">
          <img
            src="/images/prod-jacket-camel.jpg"
            alt="THE COLLECTIVE SHOP Client Account"
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-7 flex flex-col justify-end">
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#E6DEC8] mb-1.5">
              Client Membership
            </p>
            <h2 className="font-editorial text-3xl text-white">
              Access Your Collective Profile
            </h2>
            <p className="text-xs text-neutral-300 mt-2">
              Track orders, manage saved wishlist items, and enjoy faster checkout.
            </p>
          </div>
        </div>

        {/* Form Right */}
        <div className="md:col-span-7 p-7 sm:p-10">
          <div className="flex border-b border-[#E6DEC8] mb-7">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`pb-3 pr-6 text-xs tracking-[0.2em] uppercase font-semibold border-b-2 transition-colors cursor-pointer ${
                mode === 'login'
                  ? 'border-[#111111] text-[#111111]'
                  : 'border-transparent text-[#73706A]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`pb-3 px-6 text-xs tracking-[0.2em] uppercase font-semibold border-b-2 transition-colors cursor-pointer ${
                mode === 'register'
                  ? 'border-[#111111] text-[#111111]'
                  : 'border-transparent text-[#73706A]'
              }`}
            >
              Create Account
            </button>
          </div>

          {error && (
            <div className="mb-5 p-3 bg-red-50 border border-red-200 text-red-800 text-xs">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98201 00000"
                    className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs focus:outline-none"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-[#111111] hover:bg-[#222220] text-white text-xs tracking-[0.22em] uppercase font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {mode === 'login' ? 'Sign In' : 'Create Account'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {mode === 'login' && (
            <div className="mt-6 p-4 bg-[#F2EDE4] border border-[#E6DEC8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-[11px] text-[#222220]">
                <p className="font-semibold uppercase tracking-[0.14em] mb-0.5">
                  Preview Customer Account
                </p>
                <p className="text-[#73706A]">
                  aarav@collective.demo · password123
                </p>
              </div>
              <button
                type="button"
                onClick={fillDemo}
                className="px-3.5 py-2 bg-white border border-[#111111] text-[10px] tracking-[0.18em] uppercase font-semibold hover:bg-[#111111] hover:text-white transition-colors cursor-pointer shrink-0"
              >
                Use Demo Account
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
