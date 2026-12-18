import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe, Heart, MapPin, Search, ShoppingBag, User } from 'lucide-react';
import { TOP_NAV_ITEMS, type MegaMenuKey } from '../data/navigation';
import { useStore } from '../context/StoreContext';
import { PROMO_MESSAGES_I18N, TOP_NAV_LABELS_VI, UI_TEXT } from '../i18n/translations';
import { BrandLogo } from './BrandLogo';
import { MegaMenu } from './MegaMenu';

export type HeaderMode = 'transparent-light' | 'transparent-dark' | 'solid';

export const Header: React.FC = () => {
  const location = useLocation();
  const { bagCount, openOverlay, closeOverlay, activeOverlay, region, language, setLanguage } = useStore();
  const t = UI_TEXT[language];
  const promoList = PROMO_MESSAGES_I18N[language];
  const [scrolled, setScrolled] = useState(false);
  const [promoIdx, setPromoIdx] = useState(0);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(max-width: 1023px)').matches
      : false
  );
  const [megaMenuKey, setMegaMenuKey] = useState<MegaMenuKey | null>(null);
  const [headerHovered, setHeaderHovered] = useState(false);

  // Rotate top announcement banner smoothly
  useEffect(() => {
    const timer = window.setInterval(() => {
      setPromoIdx((prev) => (prev + 1) % promoList.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [promoList.length]);

  // Close overlays and mega menu whenever route changes
  useEffect(() => {
    setMegaMenuKey(null);
    closeOverlay();
  }, [location.pathname, location.search, closeOverlay]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(max-width: 1023px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const isHeroOverlayRoute = location.pathname === '/' || location.pathname === '/discover';
  const isMobilePdpRoute = isMobile && location.pathname.startsWith('/product/');

  let headerMode: HeaderMode = 'solid';
  if (!scrolled && !megaMenuKey && !headerHovered && !activeOverlay) {
    if (isHeroOverlayRoute) {
      headerMode = 'transparent-light';
    } else if (isMobilePdpRoute) {
      headerMode = 'transparent-dark';
    }
  }

  const logoTone = headerMode === 'transparent-light' ? 'white' : 'navy';
  const activePromo = promoList[promoIdx % promoList.length];

  return (
    <>
      <header
        className="ms-header-wrap"
        data-header-mode={headerMode}
        onMouseEnter={() => setHeaderHovered(true)}
        onMouseLeave={() => {
          setHeaderHovered(false);
          setMegaMenuKey(null);
        }}
      >
        {/* Top Navy Announcement Bar (4-message rotating ticker + 1-click EN/VI toggle) */}
        <div className="ms-promo-bar">
          <div className="ms-promo-msg" aria-live="polite">
            <span>
              {activePromo.short}
              <span className="ms-promo-desktop-extra">{activePromo.extra}</span>
            </span>
            <button
              type="button"
              className="ms-promo-details-btn"
              onClick={() => openOverlay('promo-details')}
            >
              {t.details}
            </button>
          </div>

          <div className="ms-lang-quick-switch" role="group" aria-label="Language switch">
            <button
              type="button"
              className={`ms-lang-btn ${language === 'en' ? 'is-active' : ''}`}
              aria-pressed={language === 'en'}
              onClick={() => setLanguage('en')}
            >
              EN
            </button>
            <span aria-hidden="true" style={{ opacity: 0.45 }}>|</span>
            <button
              type="button"
              className={`ms-lang-btn ${language === 'vi' ? 'is-active' : ''}`}
              aria-pressed={language === 'vi'}
              onClick={() => setLanguage('vi')}
            >
              VI
            </button>
          </div>

          <div className="ms-promo-utilities">
            <button
              type="button"
              className="ms-promo-util-btn"
              onClick={() => openOverlay('region')}
              aria-label="Select region and language"
            >
              <Globe size={13} strokeWidth={1.6} />
              <span>{region}</span>
            </button>
            <Link to="/stores" className="ms-promo-util-btn">
              <MapPin size={13} strokeWidth={1.6} />
              <span>{t.findStore}</span>
            </Link>
          </div>
        </div>

        {/* Main Navigation Row */}
        <div className="ms-navbar">
          <div className="ms-nav-left">
            <Link to="/" className="ms-header-brand" aria-label="Maison Solène Home">
              <BrandLogo variant="wordmark" tone={logoTone} size={isMobile ? 'sm' : 'md'} />
            </Link>

            <nav className="ms-desktop-nav" aria-label="Primary navigation">
              {TOP_NAV_ITEMS.map((item) => {
                const isActive =
                  megaMenuKey === item.megaMenuKey ||
                  (item.to !== '/' && location.pathname.startsWith(item.to));
                const navLabel = language === 'vi' ? (TOP_NAV_LABELS_VI[item.id] ?? item.label) : item.label;
                return (
                  <Link
                    key={item.id}
                    to={item.to}
                    className={`ms-desktop-nav-item ${item.accent === 'gold' ? 'is-gold' : ''} ${
                      isActive ? 'is-active' : ''
                    }`}
                    onMouseEnter={() => setMegaMenuKey(item.megaMenuKey)}
                    onFocus={() => setMegaMenuKey(item.megaMenuKey)}
                    onClick={() => setMegaMenuKey(null)}
                  >
                    {navLabel}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right icon order aligned to luxury standard: Search → Wishlist → Account → Bag */}
          <div className="ms-nav-actions">
            <button
              type="button"
              className="ms-icon-btn"
              aria-label="Open search"
              onClick={() => {
                setMegaMenuKey(null);
                openOverlay('search');
              }}
            >
              <Search size={19} strokeWidth={1.5} />
            </button>

            <Link
              to="/wishlist"
              className="ms-icon-btn ms-desktop-only-action"
              aria-label="Wishlist"
            >
              <Heart size={19} strokeWidth={1.5} />
            </Link>

            <Link
              to="/account"
              className="ms-icon-btn ms-desktop-only-action"
              aria-label="My Account"
            >
              <User size={19} strokeWidth={1.5} />
            </Link>

            <Link to="/cart" className="ms-icon-btn" aria-label={`Shopping bag (${bagCount} items)`}>
              <ShoppingBag size={19} strokeWidth={1.5} />
              {bagCount > 0 && <span className="ms-bag-badge">{bagCount}</span>}
            </Link>

            <button
              type="button"
              className="ms-icon-btn ms-mobile-menu-btn"
              aria-label="Open menu"
              onClick={() => openOverlay('mobile-menu')}
            >
              <span className="ms-two-line-icon" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Mega-Menu (all 7 top-level navigation items) */}
        {megaMenuKey && <MegaMenu menuKey={megaMenuKey} onClose={() => setMegaMenuKey(null)} />}
      </header>
    </>
  );
};
