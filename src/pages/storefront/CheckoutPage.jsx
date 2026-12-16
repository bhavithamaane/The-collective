import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Truck,
  CreditCard,
  Lock,
  ArrowRight,
  ShoppingBag,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPrice } from '../../utils/formatters';

export function CheckoutPage() {
  const { cart, cartSubtotal, customer, placeOrder, showToast } = useStore();

  const shippingFee = cartSubtotal >= 2499 || cartSubtotal === 0 ? 0 : 149;
  const grandTotal = cartSubtotal + shippingFee;

  const [form, setForm] = useState({
    customerName: customer?.name || '',
    customerEmail: customer?.email || '',
    phone: customer?.phone || '',
    line1: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'India',
  });
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setSubmitting(true);
    try {
      const order = await placeOrder({
        customerName: form.customerName,
        customerEmail: form.customerEmail,
        phone: form.phone,
        shippingAddress: {
          line1: form.line1,
          city: form.city,
          state: form.state,
          postalCode: form.postalCode,
          country: form.country,
        },
        items: cart,
        subtotal: cartSubtotal,
        shippingFee,
        total: grandTotal,
        paymentMethod,
      });
      setConfirmedOrder(order);
      showToast(`Order ${order.id} confirmed!`);
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 sm:py-24 text-center">
        <CheckCircle2 className="w-12 h-12 text-[#111111] mx-auto mb-5 stroke-[1.3]" />
        <p className="text-[10px] tracking-[0.28em] uppercase text-[#73706A] mb-2">
          Order Confirmed
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#111111] mb-3">
          Thank You, {confirmedOrder.customerName.split(' ')[0]}
        </h1>
        <p className="text-xs sm:text-sm text-[#222220] mb-8">
          Your order <span className="font-semibold">{confirmedOrder.id}</span> has been
          received and will be dispatched within 24 hours via {confirmedOrder.paymentMethod}.
        </p>

        <div className="bg-white border border-[#E6DEC8] p-6 text-left mb-8 space-y-3 text-xs">
          <div className="flex justify-between">
            <span className="text-[#73706A]">Order Reference</span>
            <span className="font-semibold">{confirmedOrder.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#73706A]">Payment Method</span>
            <span className="font-medium">{confirmedOrder.paymentMethod}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#73706A]">Amount Payable on Delivery</span>
            <span className="font-semibold text-sm">{formatPrice(confirmedOrder.total)}</span>
          </div>
          <div className="pt-2 border-t border-[#E6DEC8] text-[#73706A]">
            Delivering to: {confirmedOrder.shippingAddress.line1},{' '}
            {confirmedOrder.shippingAddress.city}, {confirmedOrder.shippingAddress.state}{' '}
            {confirmedOrder.shippingAddress.postalCode}
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/orders"
            className="px-7 py-3.5 bg-[#111111] text-white text-xs tracking-[0.2em] uppercase font-medium"
          >
            View Order History
          </Link>
          <Link
            to="/shop"
            className="px-7 py-3.5 border border-[#111111] text-[#111111] text-xs tracking-[0.2em] uppercase font-medium"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <ShoppingBag className="w-10 h-10 text-[#C7BFB0] mx-auto mb-4 stroke-[1.2]" />
        <h1 className="font-editorial text-4xl mb-2">Your Bag Is Empty</h1>
        <p className="text-xs text-[#73706A] mb-6">
          Add pieces to your shopping bag before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="inline-block px-7 py-3.5 bg-[#111111] text-white text-xs tracking-[0.2em] uppercase"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
      <div className="border-b border-[#E6DEC8] pb-6 mb-10">
        <p className="text-[10px] tracking-[0.28em] uppercase text-[#73706A] mb-2">
          THE COLLECTIVE SHOP · CHECKOUT
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl text-[#111111]">
          Shipping & Payment
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Shipping + Payment */}
        <div className="lg:col-span-7 space-y-8">
          <section className="bg-white border border-[#E6DEC8] p-6 sm:p-8 space-y-5">
            <h2 className="text-xs tracking-[0.22em] uppercase font-semibold text-[#111111] border-b border-[#E6DEC8] pb-3">
              1. Contact & Delivery Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="customerName"
                  required
                  value={form.customerName}
                  onChange={handleChange}
                  placeholder="e.g. Aarav Mehta"
                  className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="customerEmail"
                  required
                  value={form.customerEmail}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                Mobile Number *
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 98201 00000"
                className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                Street Address / Apartment *
              </label>
              <input
                type="text"
                name="line1"
                required
                value={form.line1}
                onChange={handleChange}
                placeholder="House no., building, street name"
                className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                  City *
                </label>
                <input
                  type="text"
                  name="city"
                  required
                  value={form.city}
                  onChange={handleChange}
                  className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                  State *
                </label>
                <input
                  type="text"
                  name="state"
                  required
                  value={form.state}
                  onChange={handleChange}
                  className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#73706A] mb-1.5">
                  PIN / Postal Code *
                </label>
                <input
                  type="text"
                  name="postalCode"
                  required
                  value={form.postalCode}
                  onChange={handleChange}
                  className="w-full border border-[#C7BFB0] focus:border-[#111111] px-3.5 py-2.5 text-xs focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Payment Options */}
          <section className="bg-white border border-[#E6DEC8] p-6 sm:p-8 space-y-4">
            <h2 className="text-xs tracking-[0.22em] uppercase font-semibold text-[#111111] border-b border-[#E6DEC8] pb-3">
              2. Payment Method
            </h2>

            {/* Cash on Delivery (Active) */}
            <label
              className={`flex items-start gap-4 p-4 border cursor-pointer transition-colors ${
                paymentMethod === 'Cash on Delivery'
                  ? 'border-[#111111] bg-[#FAF8F5]'
                  : 'border-[#E6DEC8]'
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value="Cash on Delivery"
                checked={paymentMethod === 'Cash on Delivery'}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="mt-1 accent-[#111111]"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] flex items-center gap-2">
                    <Truck className="w-4 h-4" />
                    Cash on Delivery (COD)
                  </span>
                  <span className="text-[10px] tracking-[0.16em] uppercase bg-[#111111] text-[#E6DEC8] px-2 py-0.5">
                    Active
                  </span>
                </div>
                <p className="text-xs text-[#73706A] mt-1">
                  Pay in cash or UPI upon delivery at your doorstep. No extra COD fee.
                </p>
              </div>
            </label>

            {/* Online Payment (Future Stage) */}
            <div className="flex items-start gap-4 p-4 border border-dashed border-[#C7BFB0] bg-[#F2EDE4]/50 opacity-75">
              <input type="radio" disabled className="mt-1" />
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] flex items-center gap-2 text-[#222220]">
                    <CreditCard className="w-4 h-4" />
                    Online Payment (Cards / UPI / Netbanking)
                  </span>
                  <span className="text-[10px] tracking-[0.16em] uppercase bg-[#E6DEC8] text-[#111111] px-2.5 py-0.5 font-medium">
                    Coming in Stage 2
                  </span>
                </div>
                <p className="text-xs text-[#73706A] mt-1">
                  Secure online payment gateway integration will be enabled in the next release stage.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-[#E6DEC8] p-6 sm:p-8 sticky top-28">
            <h2 className="text-xs tracking-[0.22em] uppercase font-semibold text-[#111111] border-b border-[#E6DEC8] pb-3 mb-5">
              Order Summary ({cart.length} {cart.length === 1 ? 'item' : 'items'})
            </h2>

            <div className="space-y-4 max-h-80 overflow-y-auto pr-1 mb-6">
              {cart.map((item) => (
                <div
                  key={`${item.productId}-${item.size}-${item.colour}`}
                  className="flex gap-3.5"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-20 object-cover bg-[#F2EDE4] shrink-0"
                  />
                  <div className="flex-1 text-xs">
                    <p className="font-medium text-[#111111]">{item.name}</p>
                    <p className="text-[#73706A] mt-0.5">
                      {item.size} · {item.colour} · Qty {item.quantity}
                    </p>
                    <p className="font-semibold text-[#111111] mt-1.5">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 border-t border-[#E6DEC8] pt-4 text-xs">
              <div className="flex justify-between text-[#73706A]">
                <span>Subtotal</span>
                <span className="text-[#111111] font-medium">{formatPrice(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-[#73706A]">
                <span>Express Shipping</span>
                <span className="text-[#111111] font-medium">
                  {shippingFee === 0 ? 'Complimentary' : formatPrice(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#E6DEC8] text-sm font-semibold text-[#111111]">
                <span>Total Payable</span>
                <span>{formatPrice(grandTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 w-full py-4 bg-[#111111] hover:bg-[#222220] text-white text-xs tracking-[0.22em] uppercase font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Confirming Order...' : 'Place Order (Cash on Delivery)'}
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-[#73706A]">
              <Lock className="w-3.5 h-3.5" />
              Dispatched in signature garment packaging
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
