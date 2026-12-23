import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { PRODUCTS } from '../data/products';
import { storage } from '../services/storage';
import { calculatePriceBreakdown } from '../utils/pricing';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [wishlistIds, setWishlistIds] = useState(() => storage.getWishlist());
  const [cartItems, setCartItems] = useState(() => storage.getCart());
  const [orders, setOrders] = useState(() => storage.getOrders());

  // Navigation & UI overlays
  const [activeCollection, setActiveCollection] = useState('all');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [isTryOnOpen, setIsTryOnOpen] = useState(false);
  const [tryOnPresetId, setTryOnPresetId] = useState(null);
  const [latestOrder, setLatestOrder] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    storage.saveWishlist(wishlistIds);
  }, [wishlistIds]);

  useEffect(() => {
    storage.saveCart(cartItems);
  }, [cartItems]);

  useEffect(() => {
    storage.saveOrders(orders);
  }, [orders]);

  const showToast = useCallback((message, tone = 'gold') => {
    setToast({ message, tone, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Wishlist actions
  const toggleWishlist = useCallback(
    (productId) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(`Removed from wishlist`, 'subtle');
          return prev.filter((id) => id !== productId);
        }
        showToast(`${product ? product.name : 'Item'} saved to wishlist`, 'gold');
        return [productId, ...prev];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback((productId) => wishlistIds.includes(productId), [wishlistIds]);

  // Cart actions
  const addToCart = useCallback(
    (productId, quantity = 1) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;
      setCartItems((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        if (existing) {
          return prev.map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
              : item
          );
        }
        return [{ productId, quantity }, ...prev];
      });
      showToast(`${product.name} added to your bag`, 'gold');
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((productId, quantity) => {
    if (quantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity: Math.min(10, quantity) } : item
      )
    );
  }, []);

  const removeFromCart = useCallback(
    (productId) => {
      setCartItems((prev) => prev.filter((item) => item.productId !== productId));
      showToast('Removed from shopping bag', 'subtle');
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  // Derived cart details & totals
  const cartDetailed = useMemo(() => {
    return cartItems
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        const pricing = calculatePriceBreakdown(product);
        return {
          ...item,
          product,
          pricing,
          lineTotal: pricing.totalPrice * item.quantity,
        };
      })
      .filter(Boolean);
  }, [cartItems]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotalBeforeGst = useMemo(
    () => cartDetailed.reduce((sum, item) => sum + item.pricing.subtotalBeforeGst * item.quantity, 0),
    [cartDetailed]
  );

  const cartGstTotal = useMemo(
    () => cartDetailed.reduce((sum, item) => sum + item.pricing.gstAmount * item.quantity, 0),
    [cartDetailed]
  );

  const cartGrandTotal = useMemo(
    () => cartDetailed.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartDetailed]
  );

  const wishlistProducts = useMemo(
    () => wishlistIds.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean),
    [wishlistIds]
  );

  // Quick navigate to catalog with collection/category pre-selected
  const navigateToCatalog = useCallback((collection = 'all', category = 'All') => {
    setActiveCollection(collection);
    setActiveCategory(category);
    const el = document.getElementById('collections-catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const openTryOnWithProduct = useCallback((productId = null) => {
    setTryOnPresetId(productId);
    setIsTryOnOpen(true);
  }, []);

  const recordOrder = useCallback((order) => {
    setOrders((prev) => [order, ...prev]);
    setLatestOrder(order);
  }, []);

  const value = {
    products: PRODUCTS,
    wishlistIds,
    wishlistProducts,
    toggleWishlist,
    isInWishlist,
    cartItems,
    cartDetailed,
    cartCount,
    cartSubtotalBeforeGst,
    cartGstTotal,
    cartGrandTotal,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    orders,
    latestOrder,
    setLatestOrder,
    recordOrder,
    activeCollection,
    setActiveCollection,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    navigateToCatalog,
    selectedProduct,
    setSelectedProduct,
    isCartOpen,
    setIsCartOpen,
    isWishlistOpen,
    setIsWishlistOpen,
    isSearchOpen,
    setIsSearchOpen,
    isCheckoutOpen,
    setIsCheckoutOpen,
    isTrackingOpen,
    setIsTrackingOpen,
    isTryOnOpen,
    setIsTryOnOpen,
    tryOnPresetId,
    openTryOnWithProduct,
    toast,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
