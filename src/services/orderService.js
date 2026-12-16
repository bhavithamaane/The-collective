import { SEED_ORDERS } from '../data/seedData';

const ORDERS_KEY = 'tcs_orders_v1';

function readOrders() {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(SEED_ORDERS));
      return [...SEED_ORDERS];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...SEED_ORDERS];
  } catch {
    return [...SEED_ORDERS];
  }
}

function writeOrders(orders) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

export const orderService = {
  async getAll() {
    // Stage 2 Supabase:
    // const { data, error } = await supabase.from('orders').select('*, order_items(*)').order('created_at', { ascending: false });
    return readOrders();
  },

  async getByCustomer(customerId, customerEmail) {
    const orders = readOrders();
    return orders.filter(
      (o) =>
        (customerId && o.customerId === customerId) ||
        (customerEmail && o.customerEmail?.toLowerCase() === customerEmail.toLowerCase())
    );
  },

  async create(orderInput) {
    const orders = readOrders();
    const orderNumber = Math.floor(1000 + Math.random() * 9000);
    const newOrder = {
      ...orderInput,
      id: `ORD-2026-${orderNumber}`,
      status: 'Pending',
      paymentStatus:
        orderInput.paymentMethod === 'Cash on Delivery'
          ? 'Pending Collection'
          : 'Pending',
      createdAt: new Date().toISOString(),
    };
    const updated = [newOrder, ...orders];
    writeOrders(updated);
    return newOrder;
  },

  async updateStatus(orderId, status) {
    const orders = readOrders();
    const updated = orders.map((o) => {
      if (o.id !== orderId) return o;
      return {
        ...o,
        status,
        paymentStatus:
          status === 'Delivered' && o.paymentMethod === 'Cash on Delivery'
            ? 'Collected'
            : o.paymentStatus,
      };
    });
    writeOrders(updated);
    return updated.find((o) => o.id === orderId) || null;
  },
};
