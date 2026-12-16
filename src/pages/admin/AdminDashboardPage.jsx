import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  IndianRupee,
  ShoppingBag,
  Package,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { formatDate, formatPrice } from '../../utils/formatters';
import { SalesChart } from '../../components/admin/SalesChart';

export function AdminDashboardPage() {
  const { products, orders } = useAdmin();

  const metrics = useMemo(() => {
    const validOrders = orders.filter((o) => o.status !== 'Cancelled');
    const totalRevenue = validOrders.reduce((sum, o) => sum + (o.total || 0), 0);
    const activeCount = products.filter((p) => p.status === 'Active').length;
    const lowStock = products.filter((p) => p.stockQuantity <= 20);
    const totalStock = products.reduce((sum, p) => sum + (p.stockQuantity || 0), 0);
    return {
      totalRevenue,
      totalOrders: orders.length,
      pendingOrders: orders.filter((o) => o.status === 'Pending').length,
      activeCount,
      lowStock,
      totalStock,
    };
  }, [products, orders]);

  const weeklyChartData = useMemo(() => {
    // Combine baseline studio week + live order totals for visual overview
    const liveTotal = orders.reduce((s, o) => s + (o.total || 0), 0);
    return [
      { label: 'Mon', value: 14200 },
      { label: 'Tue', value: 19800 },
      { label: 'Wed', value: 16400 },
      { label: 'Thu', value: 24500 },
      { label: 'Fri', value: 31200 },
      { label: 'Sat', value: 38900 },
      { label: 'Today', value: Math.max(12000, liveTotal) },
    ];
  }, [orders]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-[0.26em] uppercase text-[#73706A] mb-1">
            Studio Overview
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl text-[#111111]">
            Operations Dashboard
          </h1>
        </div>
        <div className="flex gap-3">
          <Link
            to="/admin/products"
            className="px-4 py-2.5 bg-[#111111] text-white text-xs tracking-[0.16em] uppercase font-medium"
          >
            Manage Catalog
          </Link>
          <Link
            to="/admin/orders"
            className="px-4 py-2.5 border border-[#111111] text-[#111111] text-xs tracking-[0.16em] uppercase font-medium bg-white"
          >
            View Orders
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E6DEC8] p-5">
          <div className="flex items-center justify-between text-[#73706A] mb-3">
            <span className="text-[10px] tracking-[0.2em] uppercase font-semibold">
              Gross Revenue
            </span>
            <IndianRupee className="w-4 h-4" />
          </div>
          <p className="text-2xl font-semibold text-[#111111]">
            {formatPrice(metrics.totalRevenue)}
          </p>
          <p className="text-[11px] text-[#73706A] mt-1">
            From {metrics.totalOrders} studio orders
          </p>
        </div>

        <div className="bg-white border border-[#E6DEC8] p-5">
          <div className="flex items-center justify-between text-[#73706A] mb-3">
            <span className="text-[10px] tracking-[0.2em] uppercase font-semibold">
              Customer Orders
            </span>
            <ShoppingBag className="w-4 h-4" />
          </div>
          <p className="text-2xl font-semibold text-[#111111]">{metrics.totalOrders}</p>
          <p className="text-[11px] text-amber-800 mt-1">
            {metrics.pendingOrders} pending confirmation
          </p>
        </div>

        <div className="bg-white border border-[#E6DEC8] p-5">
          <div className="flex items-center justify-between text-[#73706A] mb-3">
            <span className="text-[10px] tracking-[0.2em] uppercase font-semibold">
              Active Catalog
            </span>
            <Package className="w-4 h-4" />
          </div>
          <p className="text-2xl font-semibold text-[#111111]">
            {metrics.activeCount} / {products.length}
          </p>
          <p className="text-[11px] text-[#73706A] mt-1">
            {metrics.totalStock} total units in stock
          </p>
        </div>

        <div className="bg-white border border-[#E6DEC8] p-5">
          <div className="flex items-center justify-between text-[#73706A] mb-3">
            <span className="text-[10px] tracking-[0.2em] uppercase font-semibold">
              Low Stock Alerts
            </span>
            <AlertTriangle className="w-4 h-4 text-amber-700" />
          </div>
          <p className="text-2xl font-semibold text-[#111111]">
            {metrics.lowStock.length}
          </p>
          <p className="text-[11px] text-[#73706A] mt-1">
            SKUs at or below 20 units
          </p>
        </div>
      </div>

      {/* Chart + Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-[#E6DEC8] p-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h2 className="text-xs tracking-[0.2em] uppercase font-semibold">
                7-Day Revenue Pulse
              </h2>
              <p className="text-[11px] text-[#73706A]">
                Hover bars to inspect daily gross volume
              </p>
            </div>
            <Link
              to="/admin/analytics"
              className="text-[11px] uppercase tracking-[0.16em] inline-flex items-center gap-1 hover:underline"
            >
              Full Analytics <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <SalesChart data={weeklyChartData} />
        </div>

        <div className="lg:col-span-5 bg-white border border-[#E6DEC8] p-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#E6DEC8] mb-4">
            <h2 className="text-xs tracking-[0.2em] uppercase font-semibold">
              Inventory Watchlist
            </h2>
            <Link
              to="/admin/products"
              className="text-[11px] uppercase tracking-[0.16em] hover:underline"
            >
              Edit Stock
            </Link>
          </div>
          <div className="space-y-3">
            {metrics.lowStock.slice(0, 5).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 py-2 border-b border-[#F2EDE4] last:border-0"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={item.images?.[0]}
                    alt=""
                    className="w-10 h-12 object-cover bg-[#F2EDE4] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-medium truncate">{item.name}</p>
                    <p className="text-[11px] text-[#73706A]">{item.category}</p>
                  </div>
                </div>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 shrink-0 ${
                    item.stockQuantity <= 10
                      ? 'bg-red-50 text-red-800'
                      : 'bg-amber-50 text-amber-800'
                  }`}
                >
                  {item.stockQuantity} left
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white border border-[#E6DEC8] p-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#E6DEC8] mb-4">
          <h2 className="text-xs tracking-[0.2em] uppercase font-semibold">
            Recent Customer Orders
          </h2>
          <Link
            to="/admin/orders"
            className="text-[11px] uppercase tracking-[0.16em] inline-flex items-center gap-1 hover:underline"
          >
            Manage All <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E6DEC8] text-[10px] tracking-[0.18em] uppercase text-[#73706A]">
                <th className="py-3 pr-4">Order</th>
                <th className="py-3 pr-4">Customer</th>
                <th className="py-3 pr-4">Date</th>
                <th className="py-3 pr-4">Payment</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F2EDE4]">
              {orders.slice(0, 5).map((order) => (
                <tr key={order.id} className="hover:bg-[#FAF8F5]">
                  <td className="py-3 pr-4 font-semibold">{order.id}</td>
                  <td className="py-3 pr-4">{order.customerName}</td>
                  <td className="py-3 pr-4 text-[#73706A]">
                    {formatDate(order.createdAt)}
                  </td>
                  <td className="py-3 pr-4">{order.paymentMethod}</td>
                  <td className="py-3 pr-4">
                    <span className="px-2.5 py-0.5 bg-[#F2EDE4] text-[10px] uppercase tracking-wider font-medium">
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 text-right font-semibold">
                    {formatPrice(order.total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
