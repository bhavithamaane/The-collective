import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, LogOut, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { orderService } from '../../services/orderService';
import { formatDate, formatPrice } from '../../utils/formatters';

const STATUS_BADGE = {
  Pending: 'bg-amber-50 text-amber-900 border-amber-200',
  Confirmed: 'bg-stone-100 text-stone-900 border-stone-300',
  Packed: 'bg-blue-50 text-blue-900 border-blue-200',
  Shipped: 'bg-indigo-50 text-indigo-900 border-indigo-200',
  Delivered: 'bg-emerald-50 text-emerald-900 border-emerald-200',
  Cancelled: 'bg-red-50 text-red-900 border-red-200',
};

export function OrdersPage() {
  const { customer, logoutCustomer } = useStore();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        if (customer) {
          const list = await orderService.getByCustomer(customer.id, customer.email);
          setOrders(list);
        } else {
          // If guest placed orders in this browser session, show recent orders or prompt sign-in
          setOrders([]);
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [customer]);

  if (!customer) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <Package className="w-10 h-10 text-[#C7BFB0] mx-auto mb-4 stroke-[1.2]" />
        <h1 className="font-editorial text-4xl text-[#111111] mb-3">
          Sign In to View Order History
        </h1>
        <p className="text-xs text-[#73706A] mb-7">
          Access your past purchases, track live fulfillment status, and manage deliveries.
        </p>
        <Link
          to="/account"
          className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#111111] text-white text-xs tracking-[0.2em] uppercase font-medium"
        >
          Sign In / Register <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
      <div className="border-b border-[#E6DEC8] pb-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-[0.28em] uppercase text-[#73706A] mb-2">
            Client Profile · {customer.email}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#111111]">
            Welcome, {customer.name}
          </h1>
        </div>
        <button
          type="button"
          onClick={logoutCustomer}
          className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#111111] text-xs tracking-[0.16em] uppercase font-medium hover:bg-[#111111] hover:text-white transition-colors self-start sm:self-auto cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign Out
        </button>
      </div>

      <h2 className="text-xs tracking-[0.22em] uppercase font-semibold text-[#111111] mb-6">
        Order History ({orders.length})
      </h2>

      {loading ? (
        <p className="text-xs text-[#73706A]">Loading orders...</p>
      ) : orders.length === 0 ? (
        <div className="bg-white border border-[#E6DEC8] p-14 text-center">
          <p className="font-editorial text-3xl text-[#111111] mb-2">No orders yet</p>
          <p className="text-xs text-[#73706A] mb-6">
            Explore our latest drop to place your first order.
          </p>
          <Link
            to="/shop"
            className="inline-block px-7 py-3 bg-[#111111] text-white text-xs tracking-[0.2em] uppercase"
          >
            Shop Collection
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white border border-[#E6DEC8] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E6DEC8]">
                <div className="flex flex-wrap items-center gap-6 text-xs">
                  <div>
                    <span className="text-[#73706A] block text-[10px] uppercase tracking-[0.16em]">
                      Order ID
                    </span>
                    <span className="font-semibold text-[#111111]">{order.id}</span>
                  </div>
                  <div>
                    <span className="text-[#73706A] block text-[10px] uppercase tracking-[0.16em]">
                      Placed On
                    </span>
                    <span className="font-medium">{formatDate(order.createdAt)}</span>
                  </div>
                  <div>
                    <span className="text-[#73706A] block text-[10px] uppercase tracking-[0.16em]">
                      Payment
                    </span>
                    <span className="font-medium">{order.paymentMethod}</span>
                  </div>
                  <div>
                    <span className="text-[#73706A] block text-[10px] uppercase tracking-[0.16em]">
                      Total
                    </span>
                    <span className="font-semibold text-[#111111]">
                      {formatPrice(order.total)}
                    </span>
                  </div>
                </div>

                <span
                  className={`px-3 py-1 border text-[10px] tracking-[0.18em] uppercase font-semibold ${
                    STATUS_BADGE[order.status] || 'bg-stone-100 text-stone-800'
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div className="pt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {order.items.map((item, idx) => (
                  <div
                    key={`${order.id}-${item.productId}-${idx}`}
                    className="flex gap-3.5 items-center"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-20 object-cover bg-[#F2EDE4] shrink-0"
                    />
                    <div className="text-xs">
                      <Link
                        to={`/product/${item.productId}`}
                        className="font-medium text-[#111111] hover:underline"
                      >
                        {item.name}
                      </Link>
                      <p className="text-[#73706A] mt-0.5">
                        Size {item.size} · {item.colour} · Qty {item.quantity}
                      </p>
                      <p className="font-semibold mt-1">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
