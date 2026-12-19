import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  Heart,
  MapPin,
  MessageSquare,
  User,
  X,
} from 'lucide-react';
import {
  MOBILE_MENU_TREE,
  type MobileLevel1Item,
  type MobileLevel2Group,
} from '../data/navigation';
import { useStore } from '../context/StoreContext';
import { TOP_NAV_LABELS_VI, trNav } from '../i18n/translations';
import { SlideDrawer } from './SlideDrawer';
import { BrandLogo } from './BrandLogo';

export const MobileMenuDrawer: React.FC = () => {
  const { activeOverlay, closeOverlay, openOverlay, region, language, setLanguage } = useStore();
  const isOpen = activeOverlay === 'mobile-menu';
  const [level1, setLevel1] = useState<MobileLevel1Item | null>(null);
  const [level2, setLevel2] = useState<MobileLevel2Group | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setLevel1(null);
      setLevel2(null);
    }
  }, [isOpen]);

  return (
    <SlideDrawer
      open={isOpen}
      onClose={closeOverlay}
      side="right"
      size="md"
      hideHeader
      ariaLabel="Navigation menu"
    >
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100%' }}>
        {/* Top bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: '16px',
            borderBottom: '1px solid var(--ms-border)',
            marginBottom: '12px',
          }}
        >
          {level2 ? (
            <button
              type="button"
              onClick={() => setLevel2(null)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                minHeight: '44px',
                fontFamily: 'var(--font-serif)',
                fontSize: '22px',
                color: 'var(--ms-navy)',
              }}
            >
              <ChevronLeft size={18} strokeWidth={1.6} />
              <span>{trNav(level2.label, language)}</span>
            </button>
          ) : level1 ? (
            <button
              type="button"
              onClick={() => setLevel1(null)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                minHeight: '44px',
                fontFamily: 'var(--font-serif)',
                fontSize: '22px',
                color: 'var(--ms-navy)',
              }}
            >
              <ChevronLeft size={18} strokeWidth={1.6} />
              <span>{language === 'vi' ? (TOP_NAV_LABELS_VI[level1.id] ?? trNav(level1.label, language)) : level1.label}</span>
            </button>
          ) : (
            <BrandLogo variant="wordmark" tone="navy" size="sm" />
          )}

          <button
            type="button"
            className="ms-icon-btn"
            onClick={closeOverlay}
            aria-label="Close navigation menu"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* LEVEL 1 */}
        {!level1 && (
          <>
            <Link
              to="/account"
              onClick={closeOverlay}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 0',
                borderBottom: '1px solid var(--ms-border)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
                <User size={18} strokeWidth={1.5} />
                <span className="ms-serif" style={{ fontSize: '21px' }}>
                  {language === 'vi' ? 'Xin chào, Quý khách' : 'Welcome, Guest'}
                </span>
              </span>
              <ChevronRight size={16} strokeWidth={1.5} />
            </Link>

            <nav aria-label="Mobile departments" style={{ paddingBlock: '12px' }}>
              {MOBILE_MENU_TREE.map((item) => {
                const label = language === 'vi' ? (TOP_NAV_LABELS_VI[item.id] ?? trNav(item.label, language)) : item.label;
                return item.groups ? (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLevel1(item)}
                    style={{
                      width: '100%',
                      minHeight: '52px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontFamily: 'var(--font-serif)',
                      fontSize: '23px',
                      color: item.accent === 'gold' ? 'var(--ms-gold-text)' : 'var(--ms-navy)',
                    }}
                  >
                    <span>{label}</span>
                    <ChevronRight size={17} strokeWidth={1.4} />
                  </button>
                ) : (
                  <Link
                    key={item.id}
                    to={item.to ?? '/'}
                    onClick={closeOverlay}
                    style={{
                      width: '100%',
                      minHeight: '52px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontFamily: 'var(--font-serif)',
                      fontSize: '23px',
                      color: 'var(--ms-navy)',
                    }}
                  >
                    <span>{label}</span>
                    <ChevronRight size={17} strokeWidth={1.4} />
                  </Link>
                );
              })}
            </nav>

            <div
              style={{
                borderTop: '1px solid var(--ms-border)',
                paddingTop: '16px',
                marginTop: 'auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              {/* Quick EN / VI Switcher inside Mobile Menu */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: '12px',
                  marginBottom: '8px',
                  borderBottom: '1px solid var(--ms-border)',
                }}
              >
                <span className="ms-label" style={{ color: 'var(--ms-muted)' }}>
                  {language === 'vi' ? 'NGÔN NGỮ' : 'LANGUAGE'}
                </span>
                <div style={{ display: 'inline-flex', gap: '8px' }}>
                  <button
                    type="button"
                    className={`ms-pill ms-pill-outline ${language === 'en' ? 'is-active' : ''}`}
                    style={{ minHeight: '32px', paddingInline: '14px', fontSize: '12px' }}
                    onClick={() => setLanguage('en')}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    className={`ms-pill ms-pill-outline ${language === 'vi' ? 'is-active' : ''}`}
                    style={{ minHeight: '32px', paddingInline: '14px', fontSize: '12px' }}
                    onClick={() => setLanguage('vi')}
                  >
                    Tiếng Việt
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openOverlay('live-chat')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  minHeight: '44px',
                  fontSize: '12px',
                  fontWeight: 500,
                  letterSpacing: '0.14em',
                }}
              >
                <MessageSquare size={16} strokeWidth={1.5} />
                <span>{language === 'vi' ? 'TƯ VẤN TRỰC TUYẾN' : 'LIVE CHAT'}</span>
              </button>
              <Link
                to="/wishlist"
                onClick={closeOverlay}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  minHeight: '44px',
                  fontSize: '12px',
                  fontWeight: 500,
                  letterSpacing: '0.14em',
                }}
              >
                <Heart size={16} strokeWidth={1.5} />
                <span>{language === 'vi' ? 'YÊU THÍCH' : 'WISHLIST'}</span>
              </Link>
              <Link
                to="/stores"
                onClick={closeOverlay}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  minHeight: '44px',
                  fontSize: '12px',
                  fontWeight: 500,
                  letterSpacing: '0.14em',
                }}
              >
                <MapPin size={16} strokeWidth={1.5} />
                <span>{language === 'vi' ? 'CỬA HÀNG' : 'STORES'}</span>
              </Link>
              <button
                type="button"
                onClick={() => openOverlay('region')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  minHeight: '44px',
                  fontSize: '12px',
                  fontWeight: 500,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                }}
              >
                <Globe size={16} strokeWidth={1.5} />
                <span>{region}</span>
              </button>
            </div>
          </>
        )}

        {/* LEVEL 2 */}
        {level1 && !level2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {level1.groups?.map((group) =>
              group.children ? (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setLevel2(group)}
                  style={{
                    width: '100%',
                    minHeight: '50px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '15px',
                    fontWeight: 500,
                    color: group.accent === 'gold' ? 'var(--ms-gold-text)' : 'var(--ms-navy)',
                    borderBottom: '1px solid var(--ms-surface)',
                  }}
                >
                  <span>{trNav(group.label, language)}</span>
                  <ChevronRight size={16} strokeWidth={1.5} />
                </button>
              ) : (
                <Link
                  key={group.id}
                  to={group.to ?? '/'}
                  onClick={closeOverlay}
                  style={{
                    width: '100%',
                    minHeight: '50px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '15px',
                    fontWeight: 500,
                    color: group.accent === 'gold' ? 'var(--ms-gold-text)' : 'var(--ms-navy)',
                    borderBottom: '1px solid var(--ms-surface)',
                  }}
                >
                  <span>{trNav(group.label, language)}</span>
                </Link>
              )
            )}

            {level1.featured && level1.featured.length > 0 && (
              <div style={{ marginTop: '24px' }}>
                <p className="ms-eyebrow" style={{ color: 'var(--ms-muted)', marginBottom: '12px' }}>
                  {language === 'vi' ? 'TUYỂN CHỌN NỔI BẬT' : 'FEATURED EDITS'}
                </p>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: level1.featured.length === 1 ? '1fr' : 'repeat(2, minmax(0, 1fr))',
                    gap: '12px',
                  }}
                >
                  {level1.featured.map((card) => (
                    <Link
                      key={card.title}
                      to={card.to}
                      onClick={closeOverlay}
                      style={{
                        aspectRatio: '3 / 4',
                        position: 'relative',
                        background: '#161e29',
                        color: '#FFFFFF',
                        padding: '14px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                        overflow: 'hidden',
                      }}
                    >
                      <img
                        src={card.image}
                        alt={trNav(card.title, language)}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: 'center top',
                        }}
                      />
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          background:
                            'linear-gradient(180deg, rgba(10,16,25,0.08) 0%, rgba(10,16,25,0.72) 100%)',
                        }}
                      />
                      <span className="ms-eyebrow" style={{ position: 'relative', zIndex: 1, opacity: 0.9 }}>
                        {trNav(card.eyebrow, language)}
                      </span>
                      <span className="ms-serif" style={{ position: 'relative', zIndex: 1, fontSize: '18px', marginTop: '4px' }}>
                        {trNav(card.title, language)}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* LEVEL 3 */}
        {level1 && level2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {level2.children?.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={closeOverlay}
                style={{
                  minHeight: '48px',
                  display: 'flex',
                  alignItems: 'center',
                  fontSize: '15px',
                  color: 'var(--ms-navy)',
                  borderBottom: '1px solid var(--ms-surface)',
                }}
              >
                {trNav(link.label, language)}
              </Link>
            ))}
          </div>
        )}
      </div>
    </SlideDrawer>
  );
};
