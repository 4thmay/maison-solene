import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe, Heart, MapPin, Search, ShoppingBag, User } from 'lucide-react';
import type { DepartmentSlug } from '../data/slots';
import { TOP_NAV_ITEMS } from '../data/navigation';
import { useStore } from '../context/StoreContext';
import { BrandLogo } from './BrandLogo';
import { MegaMenu } from './MegaMenu';

export type HeaderMode = 'transparent-light' | 'transparent-dark' | 'solid';

export const Header: React.FC = () => {
  const location = useLocation();
  const { bagCount, openOverlay, closeOverlay, activeOverlay, region } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(max-width: 1023px)').matches
      : false
  );
  const [megaDept, setMegaDept] = useState<DepartmentSlug | null>(null);
  const [headerHovered, setHeaderHovered] = useState(false);

  // Close overlays and mega menu whenever route changes
  useEffect(() => {
    setMegaDept(null);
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
  if (!scrolled && !megaDept && !headerHovered && !activeOverlay) {
    if (isHeroOverlayRoute) {
      headerMode = 'transparent-light';
    } else if (isMobilePdpRoute) {
      headerMode = 'transparent-dark';
    }
  }

  const logoTone = headerMode === 'transparent-light' ? 'white' : 'navy';

  return (
    <>
      <header
        className="ms-header-wrap"
        data-header-mode={headerMode}
        onMouseEnter={() => setHeaderHovered(true)}
        onMouseLeave={() => {
          setHeaderHovered(false);
          setMegaDept(null);
        }}
      >
        {/* Top Navy Announcement Bar */}
        <div className="ms-promo-bar">
          <div className="ms-promo-msg">
            <span>
              Complimentary Shipping on All Orders
              <span className="ms-promo-desktop-extra"> · Signature Gift Box Included</span>
            </span>
            <button
              type="button"
              className="ms-promo-details-btn"
              onClick={() => openOverlay('promo-details')}
            >
              Details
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
              <span>Find a Store</span>
            </Link>
          </div>
        </div>

        {/* Main Navigation Row */}
        <div className="ms-navbar">
          <div className="ms-nav-left">
            <Link to="/" aria-label="Maison Solène Home">
              <BrandLogo variant="wordmark" tone={logoTone} size={isMobile ? 'sm' : 'md'} />
            </Link>

            <nav className="ms-desktop-nav" aria-label="Primary navigation">
              {TOP_NAV_ITEMS.map((item) => {
                const isActive =
                  megaDept === item.department ||
                  (item.to !== '/' && location.pathname.startsWith(item.to));
                return (
                  <Link
                    key={item.id}
                    to={item.to}
                    className={`ms-desktop-nav-item ${item.accent === 'gold' ? 'is-gold' : ''} ${
                      isActive ? 'is-active' : ''
                    }`}
                    onMouseEnter={() => {
                      if (item.department) {
                        setMegaDept(item.department);
                      } else {
                        setMegaDept(null);
                      }
                    }}
                    onClick={() => setMegaDept(null)}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="ms-nav-actions">
            <button
              type="button"
              className="ms-icon-btn"
              aria-label="Open search"
              onClick={() => {
                setMegaDept(null);
                openOverlay('search');
              }}
            >
              <Search size={19} strokeWidth={1.5} />
            </button>

            <Link
              to="/account"
              className="ms-icon-btn ms-desktop-only-action"
              aria-label="My Account"
            >
              <User size={19} strokeWidth={1.5} />
            </Link>

            <Link
              to="/wishlist"
              className="ms-icon-btn ms-desktop-only-action"
              aria-label="Wishlist"
            >
              <Heart size={19} strokeWidth={1.5} />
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

        {/* Desktop Mega-Menu */}
        {megaDept && <MegaMenu department={megaDept} onClose={() => setMegaDept(null)} />}
      </header>
    </>
  );
};
