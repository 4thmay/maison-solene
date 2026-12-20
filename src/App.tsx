import React, { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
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
import { AdminPage } from './pages/AdminPage';

const ScrollToTop: React.FC = () => {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, search]);
  return null;
};

const NotFoundPage: React.FC = () => {
  const { language } = useStore();
  return (
    <main className="ms-page-offset">
      <div className="ms-container" style={{ paddingBlock: '88px', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
          <BrandLogo variant="monogram" tone="gold" size="md" />
        </div>
        <h1 className="ms-serif" style={{ fontSize: '38px', marginBottom: '12px' }}>
          {language === 'vi' ? 'Không Tìm Thấy Trang' : 'Page Not Found'}
        </h1>
        <p style={{ fontSize: '14px', color: 'var(--ms-muted)', marginBottom: '28px' }}>
          {language === 'vi'
            ? 'Trang Maison Solène bạn yêu cầu hiện không tồn tại.'
            : 'The Maison Solène screen you requested could not be found.'}
        </p>
        <Link to="/" className="ms-btn-primary">
          {language === 'vi' ? 'QUAY VỀ TRANG CHỦ' : 'RETURN TO HOMEPAGE'}
        </Link>
      </div>
    </main>
  );
};

const FloatingUtilityButtons: React.FC = () => {
  const { openOverlay, language } = useStore();
  const { pathname } = useLocation();
  const isPdp = pathname.startsWith('/product/');
  return (
    <>
      <Link
        to="/info/accessibility"
        className={`ms-floating-btn ms-floating-left ${isPdp ? 'is-pdp-hidden' : ''}`}
        aria-label="Accessibility options"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="4.5" r="1.8" fill="currentColor" stroke="none" />
          <path d="M5 8.5h14" />
          <path d="M12 8.5v5.2" />
          <path d="M12 13.7l-3.2 6.3" />
          <path d="M12 13.7l3.2 6.3" />
        </svg>
      </Link>
      <button
        type="button"
        className="ms-floating-btn ms-floating-right ms-floating-ai-pill"
        aria-label="Open Live Chat concierge"
        onClick={() => openOverlay('live-chat')}
      >
        <span className="ms-ai-live-dot" aria-hidden="true" />
        <Sparkles size={17} strokeWidth={1.7} style={{ color: '#E2C686', flexShrink: 0 }} />
        <span className="ms-floating-ai-label">
          {language === 'vi' ? 'Trợ Lý AI' : 'AI Stylist'}
        </span>
      </button>
    </>
  );
};

const AppShell: React.FC = () => {
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <>
        <ScrollToTop />
        <Routes>
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/admin/*" element={<AdminPage />} />
        </Routes>
      </>
    );
  }

  return (
    <>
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
    </>
  );
};

export const App: React.FC = () => {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
};
