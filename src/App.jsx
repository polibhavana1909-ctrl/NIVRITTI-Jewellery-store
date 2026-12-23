import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import Header from './components/Header';
import Hero from './components/Hero';
import WorldFeatures from './components/WorldFeatures';
import CatalogSection from './components/CatalogSection';
import HeritageSection from './components/HeritageSection';
import ShowroomSection from './components/ShowroomSection';
import Footer from './components/Footer';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderTrackingModal from './components/OrderTrackingModal';
import VirtualTryOnModal from './components/VirtualTryOnModal';

function ToastNotification() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div className={`toast-notification ${toast.tone}`} role="status" aria-live="polite">
      <span className="toast-dot" aria-hidden="true" />
      <span>{toast.message}</span>
    </div>
  );
}

function NivrittiApp() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <Hero />
        <WorldFeatures />
        <CatalogSection />
        <HeritageSection />
        <ShowroomSection />
      </main>
      <Footer />

      {/* Interactive Overlays & Drawers */}
      <ProductDetailModal />
      <CartDrawer />
      <WishlistDrawer />
      <CheckoutModal />
      <OrderTrackingModal />
      <VirtualTryOnModal />
      <ToastNotification />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <NivrittiApp />
    </StoreProvider>
  );
}
