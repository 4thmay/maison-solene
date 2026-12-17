import React, { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { Accessibility, MessageSquare } from 'lucide-react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { MobileMenuDrawer } from './components/MobileMenuDrawer';
import { SearchOverlay } from './components/SearchOverlay';
import { QuickShopSheet } from './components/QuickShopSheet';
import { AddToBagDrawer } from './components/AddToBagDrawer';
import { UtilityModals } from './components/UtilityModals';
import { Footer } from './components/Footer';
import { BrandLogo } from './components/BrandLogo';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AccountPage } from './pages/AccountPage';
import { WishlistPage } from './pages/WishlistPage';
import { DiscoverPage } from './pages/DiscoverPage';
import { StoresPage } from './pages/StoresPage';
import { InfoPage } from './pages/InfoPage';

const ScrollToTop: React.FC = () => {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, search]);
  return null;
};

const NotFoundPage: React.FC = () => (
  <main className="ms-page-offset">
    <div className="ms-container" style={{ paddingBlock: '88px', textAlign: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
        <BrandLogo variant="monogram" tone="gold" size="md" />
      </div>
      <h1 className="ms-serif" style={{ fontSize: '38px', marginBottom: '12px' }}>
        Page Not Found
      </h1>
      <p style={{ fontSize: '14px', color: 'var(--ms-muted)', marginBottom: '28px' }}>
        The Maison Solène screen you requested could not be found.
      </p>
      <Link to="/" className="ms-btn-primary">
        RETURN TO HOMEPAGE
      </Link>
    </div>
  </main>
);

const FloatingUtilityButtons: React.FC = () => {
  const { openOverlay } = useStore();
  return (
    <>
      <Link
        to="/info/accessibility"
        className="ms-floating-btn ms-floating-left"
        aria-label="Accessibility options"
      >
        <Accessibility size={20} strokeWidth={1.6} />
      </Link>
      <button
        type="button"
        className="ms-floating-btn ms-floating-right"
        aria-label="Open Live Chat concierge"
        onClick={() => openOverlay('live-chat')}
      >
        <MessageSquare size={20} strokeWidth={1.6} />
      </button>
    </>
  );
};

export const App: React.FC = () => {
  return (
    <StoreProvider>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/category/:slug" element={<CategoryPage mode="category" />} />
        <Route path="/category/:slug/:sub" element={<CategoryPage mode="category" />} />
        <Route path="/search" element={<CategoryPage mode="search" />} />
        <Route path="/product/:slotId" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/checkout/confirmation" element={<CheckoutPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/stores" element={<StoresPage />} />
        <Route path="/info/:topic" element={<InfoPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
      <FloatingUtilityButtons />

      {/* Global Interactive Overlays & Drawers */}
      <MobileMenuDrawer />
      <SearchOverlay />
      <QuickShopSheet />
      <AddToBagDrawer />
      <UtilityModals />
    </StoreProvider>
  );
};
