import React, { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp, MapPin, Phone, Mail } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { ORDER_STATUSES, formatDate, formatPrice } from '../../utils/formatters';

export function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useAdmin();
  const [statusFilter, setStatusFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  const filteredOrders = useMemo(() => {
    if (statusFilter === 'All') return orders;
    return orders.filter((o) => o.status === statusFilter);
  }, [orders, statusFilter]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] tracking-[0.26em] uppercase text-[#73706A] mb-1">
          Fulfillment & Dispatch
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl text-[#111111]">
          Customer Orders ({orders.length})
        </h1>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {['All', ...ORDER_STATUSES].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
              statusFilter === st
                ? 'bg-[#111111] text-white border-[#111111]'
                : 'bg-white text-[#111111] border-[#E6DEC8] hover:border-[#111111]'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="bg-white border border-[#E6DEC8] p-12 text-center text-xs text-[#73706A]">
            No orders found in status "{statusFilter}".
          </div>
        ) : (
          filteredOrders.map((order) => {
            const isExpanded = expandedId === order.id;
            return (
              <div key={order.id} className="bg-white border border-[#E6DEC8]">
                <div className="p-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-6 text-xs">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#73706A] block">
                        Order ID
                      </span>
                      <span className="font-semibold text-[#111111]">{order.id}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#73706A] block">
                        Customer
                      </span>
                      <span className="font-medium">{order.customerName}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#73706A] block">
                        Date
                      </span>
                      <span>{formatDate(order.createdAt)}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#73706A] block">
                        Payment
                      </span>
                      <span>
                        {order.paymentMethod} ({order.paymentStatus})
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#73706A] block">
                        Total
                      </span>
                      <span className="font-semibold">{formatPrice(order.total)}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                      className="border border-[#111111] bg-[#FAF8F5] px-3 py-2 text-xs font-medium focus:outline-none cursor-pointer"
                      aria-label={`Update status for ${order.id}`}
                    >
                      {ORDER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : order.id)
                      }
                      className="p-2 border border-[#E6DEC8] hover:border-[#111111] cursor-pointer"
                      aria-label="Toggle order details"
                    >
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="px-5 pb-5 pt-4 border-t border-[#E6DEC8] bg-[#FAF8F5] grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
                    <div className="lg:col-span-5 space-y-2">
                      <p className="text-[10px] tracking-[0.18em] uppercase text-[#73706A] font-semibold">
                        Delivery Address
                      </p>
                      <p className="flex items-start gap-2 text-[#222220]">
                        <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                        <span>
                          {order.shippingAddress?.line1}, {order.shippingAddress?.city},{' '}
                          {order.shippingAddress?.state} {order.shippingAddress?.postalCode},{' '}
                          {order.shippingAddress?.country}
                        </span>
                      </p>
                      <p className="flex items-center gap-2 text-[#73706A]">
                        <Phone className="w-3.5 h-3.5" /> {order.phone}
                      </p>
                      <p className="flex items-center gap-2 text-[#73706A]">
                        <Mail className="w-3.5 h-3.5" /> {order.customerEmail}
                      </p>
                    </div>

                    <div className="lg:col-span-7 space-y-2.5">
                      <p className="text-[10px] tracking-[0.18em] uppercase text-[#73706A] font-semibold">
                        Ordered Pieces ({order.items.length})
                      </p>
                      <div className="space-y-2">
                        {order.items.map((item, idx) => (
                          <div
                            key={`${order.id}-${idx}`}
                            className="flex items-center justify-between bg-white border border-[#E6DEC8] p-2.5"
                          >
                            <div className="flex items-center gap-3">
                              <img
                                src={item.image}
                                alt=""
                                className="w-10 h-12 object-cover bg-[#F2EDE4]"
                              />
                              <div>
                                <p className="font-medium text-[#111111]">{item.name}</p>
                                <p className="text-[11px] text-[#73706A]">
                                  Size {item.size} · {item.colour} · Qty {item.quantity}
                                </p>
                              </div>
                            </div>
                            <span className="font-semibold">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
