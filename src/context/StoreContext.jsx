import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { productService } from '../services/productService';
import { orderService } from '../services/orderService';
import { authService } from '../services/authService';

const StoreContext = createContext(null);

const CART_KEY = 'tcs_cart_v1';
const WISHLIST_KEY = 'tcs_wishlist_v1';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [cart, setCart] = useState(() => readJson(CART_KEY, []));
  const [wishlist, setWishlist] = useState(() => readJson(WISHLIST_KEY, []));
  const [customer, setCustomer] = useState(() => authService.getCustomerSession());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const refreshProducts = useCallback(async () => {
    setLoadingProducts(true);
    try {
      const data = await productService.getAll();
      setProducts(data);
    } finally {
      setLoadingProducts(false);
    }
  }, []);

  useEffect(() => {
    refreshProducts();
  }, [refreshProducts]);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = useCallback(
    (product, size, colour, quantity = 1) => {
      if (!product || product.stockQuantity <= 0 || product.status === 'Out of Stock') {
        showToast('This item is currently out of stock.', 'error');
        return;
      }
      const chosenSize = size || product.sizes?.[0] || 'M';
      const chosenColour = colour || product.colours?.[0]?.name || 'Obsidian Black';

      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) =>
            item.productId === product.id &&
            item.size === chosenSize &&
            item.colour === chosenColour
        );
        if (existingIndex > -1) {
          const updated = [...prev];
          const nextQty = Math.min(product.stockQuantity, updated[existingIndex].quantity + quantity);
          updated[existingIndex] = { ...updated[existingIndex], quantity: nextQty };
          return updated;
        }
        return [
          ...prev,
          {
            productId: product.id,
            name: product.name,
            image: product.images?.[0] || '/images/prod-tee-beige.jpg',
            price: product.sellingPrice,
            originalPrice: product.originalPrice,
            size: chosenSize,
            colour: chosenColour,
            quantity,
          },
        ];
      });

      showToast(`${product.name} added to your bag`);
      setIsCartOpen(true);
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((productId, size, colour, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId === productId && item.size === size && item.colour === colour) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  }, []);

  const removeFromCart = useCallback((productId, size, colour) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.size === size && item.colour === colour)
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
        return next;
      });
    },
    [showToast]
  );

  const loginCustomer = async (credentials) => {
    const session = await authService.loginCustomer(credentials);
    setCustomer(session);
    showToast(`Welcome back, ${session.name}`);
    return session;
  };

  const registerCustomer = async (payload) => {
    const session = await authService.registerCustomer(payload);
    setCustomer(session);
    showToast(`Welcome to The Collective Shop, ${session.name}`);
    return session;
  };

  const logoutCustomer = () => {
    authService.logoutCustomer();
    setCustomer(null);
    showToast('Signed out');
  };

  const placeOrder = async (orderPayload) => {
    const created = await orderService.create({
      ...orderPayload,
      customerId: customer?.id || 'guest',
    });

    // Decrement product inventory in preview repository
    await Promise.all(
      orderPayload.items.map(async (item) => {
        const current = products.find((p) => p.id === item.productId);
        if (current) {
          const nextStock = Math.max(0, (current.stockQuantity || 0) - item.quantity);
          await productService.update(current.id, {
            stockQuantity: nextStock,
            status: nextStock === 0 ? 'Out of Stock' : current.status,
          });
        }
      })
    );

    await refreshProducts();
    clearCart();
    return created;
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const activeProducts = products.filter((p) => p.status !== 'Draft');

  const value = {
    products,
    activeProducts,
    loadingProducts,
    refreshProducts,
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    isSearchOpen,
    setIsSearchOpen,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    wishlist,
    toggleWishlist,
    customer,
    loginCustomer,
    registerCustomer,
    logoutCustomer,
    placeOrder,
    toast,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
