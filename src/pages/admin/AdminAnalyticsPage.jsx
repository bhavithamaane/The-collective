import React, { useMemo } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { CATEGORIES, ORDER_STATUSES, formatPrice } from '../../utils/formatters';
import { SalesChart } from '../../components/admin/SalesChart';

export function AdminAnalyticsPage() {
  const { products, orders } = useAdmin();

  const analytics = useMemo(() => {
    const validOrders = orders.filter((o) => o.status !== 'Cancelled');
    const totalRevenue = validOrders.reduce((s, o) => s + (o.total || 0), 0);
    const avgOrderValue = validOrders.length
      ? Math.round(totalRevenue / validOrders.length)
      : 0;
    const totalUnitsSold = validOrders.reduce(
      (s, o) => s + o.items.reduce((acc, it) => acc + it.quantity, 0),
      0
    );

    // Revenue by category from actual orders
    const catTotals = {};
    CATEGORIES.forEach((c) => {
      catTotals[c] = 0;
    });

    const productSalesCount = {};
    validOrders.forEach((order) => {
      order.items.forEach((item) => {
        const prod = products.find((p) => p.id === item.productId);
        const cat = prod?.category || 'Jackets';
        catTotals[cat] = (catTotals[cat] || 0) + item.price * item.quantity;
        productSalesCount[item.name] =
          (productSalesCount[item.name] || 0) + item.quantity;
      });
    });

    const categoryChart = CATEGORIES.map((cat) => ({
      label: cat,
      value: catTotals[cat] || 0,
    }));

    const topProducts = Object.entries(productSalesCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    const statusCounts = ORDER_STATUSES.map((st) => ({
      status: st,
      count: orders.filter((o) => o.status === st).length,
    }));

    return {
      totalRevenue,
      avgOrderValue,
      totalUnitsSold,
      categoryChart,
      topProducts,
      statusCounts,
    };
  }, [products, orders]);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[10px] tracking-[0.26em] uppercase text-[#73706A] mb-1">
          Performance Intelligence
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl text-[#111111]">
          Sales Analytics
        </h1>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-[#E6DEC8] p-6">
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#73706A] mb-2">
            Net Order Revenue
          </p>
          <p className="text-3xl font-semibold text-[#111111]">
            {formatPrice(analytics.totalRevenue)}
          </p>
        </div>

        <div className="bg-white border border-[#E6DEC8] p-6">
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#73706A] mb-2">
            Average Order Value (AOV)
          </p>
          <p className="text-3xl font-semibold text-[#111111]">
            {formatPrice(analytics.avgOrderValue)}
          </p>
        </div>

        <div className="bg-white border border-[#E6DEC8] p-6">
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#73706A] mb-2">
            Units Sold
          </p>
          <p className="text-3xl font-semibold text-[#111111]">
            {analytics.totalUnitsSold}
          </p>
        </div>
      </div>

      {/* Revenue by Category + Top Sellers */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-[#E6DEC8] p-6">
          <h2 className="text-xs tracking-[0.2em] uppercase font-semibold mb-1">
            Revenue by Category
          </h2>
          <p className="text-[11px] text-[#73706A] mb-4">
            Calculated live from current customer orders
          </p>
          <SalesChart data={analytics.categoryChart} />
        </div>

        <div className="lg:col-span-5 bg-white border border-[#E6DEC8] p-6 space-y-6">
          <div>
            <h2 className="text-xs tracking-[0.2em] uppercase font-semibold mb-3 pb-2 border-b border-[#E6DEC8]">
              Top Performing Pieces
            </h2>
            <div className="space-y-2.5 text-xs">
              {analytics.topProducts.map(([name, qty], i) => (
                <div key={name} className="flex items-center justify-between">
                  <span className="text-[#222220]">
                    <span className="text-[#73706A] mr-2">0{i + 1}.</span>
                    {name}
                  </span>
                  <span className="font-semibold">{qty} sold</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs tracking-[0.2em] uppercase font-semibold mb-3 pb-2 border-b border-[#E6DEC8]">
              Fulfillment Pipeline
            </h2>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              {analytics.statusCounts.map((item) => (
                <div
                  key={item.status}
                  className="p-2.5 bg-[#FAF8F5] border border-[#E6DEC8] flex items-center justify-between"
                >
                  <span className="text-[#73706A]">{item.status}</span>
                  <span className="font-semibold text-[#111111]">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Payment Breakdown Note */}
      <div className="bg-[#111111] text-[#FAF8F5] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-[0.24em] uppercase text-[#E6DEC8] mb-1">
            Payment Gateway Status
          </p>
          <p className="text-xs text-neutral-300">
            100% of current orders are processed via Cash on Delivery. Online Payment analytics will activate in Stage 2.
          </p>
        </div>
        <span className="px-3.5 py-2 border border-neutral-700 text-[10px] tracking-[0.18em] uppercase text-[#E6DEC8] shrink-0">
          COD Active
        </span>
      </div>
    </div>
  );
}
