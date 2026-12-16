import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/authService';
import { productService } from '../services/productService';
import { orderService } from '../services/orderService';

const AdminContext = createContext(null);

export function AdminProvider({ children }) {
  const [adminUser, setAdminUser] = useState(() => authService.getAdminSession());
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadAdminData = useCallback(async () => {
    setLoading(true);
    try {
      const [prods, ords] = await Promise.all([
        productService.getAll(),
        orderService.getAll(),
      ]);
      setProducts(prods);
      setOrders(ords);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (adminUser) {
      loadAdminData();
    }
  }, [adminUser, loadAdminData]);

  const loginAdmin = async (credentials) => {
    const session = await authService.loginAdmin(credentials);
    setAdminUser(session);
    return session;
  };

  const logoutAdmin = () => {
    authService.logoutAdmin();
    setAdminUser(null);
  };

  const createProduct = async (productInput) => {
    const created = await productService.create(productInput);
    setProducts((prev) => [created, ...prev]);
    return created;
  };

  const updateProduct = async (id, patch) => {
    const updated = await productService.update(id, patch);
    setProducts((prev) => prev.map((p) => (p.id === id ? updated : p)));
    return updated;
  };

  const deleteProduct = async (id) => {
    await productService.remove(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const updateOrderStatus = async (orderId, status) => {
    const updated = await orderService.updateStatus(orderId, status);
    setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
    return updated;
  };

  const value = {
    adminUser,
    products,
    orders,
    loading,
    loadAdminData,
    loginAdmin,
    logoutAdmin,
    createProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used inside AdminProvider');
  return ctx;
}
