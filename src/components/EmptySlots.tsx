import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { formatPrice, type EditorialSlotData, type ProductSlot } from '../data/slots';
import { useStore } from '../context/StoreContext';
import {
  UI_TEXT,
  translateBadge,
  translateColor,
  translateProductTitle,
} from '../i18n/translations';

export interface ProductSlotCardProps {
  slot: ProductSlot;
  compact?: boolean;
}

export const ProductSlotCard: React.FC<ProductSlotCardProps> = ({ slot, compact = false }) => {
  const { isWishlisted, toggleWishlist, openQuickShop, language, productOverrides } = useStore();
  const t = UI_TEXT[language];
  const [activeSwatch, setActiveSwatch] = useState(0);
  const [hovered, setHovered] = useState(false);

  const wished = isWishlisted(slot.id);
  const effectivePrice = productOverrides[slot.id]?.price ?? slot.price;
  const effectivePriceDisplay = formatPrice(effectivePrice, language);
  const effectiveOrigDisplay = slot.originalPrice ? formatPrice(slot.originalPrice, language) : undefined;
  const currentSwatch = slot.swatches[activeSwatch] ?? slot.swatches[0];
  const activeImg = currentSwatch?.image ?? slot.image;
  const activePos = currentSwatch?.imagePosition ?? slot.imagePosition ?? 'center 18%';
  const displayTitle = translateProductTitle(slot.title, language);
  const displayBadge = translateBadge(slot.badge, language);

  return (
    <article
      className="ms-product-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="ms-product-frame">
        {displayBadge && <span className="ms-slot-badge">{displayBadge}</span>}

        <Link
          to={`/product/${slot.id}`}
          className="ms-product-frame-link"
          aria-label={`View ${slot.title} (${slot.departmentLabel})`}
        >
          <img
            src={activeImg}
            alt={`${slot.title} — ${currentSwatch?.label ?? ''}`}
            loading="lazy"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: activePos,
              transition: 'transform 480ms cubic-bezier(0.22, 1, 0.36, 1)',
              transform: hovered ? 'scale(1.06)' : 'scale(1)',
            }}
          />
        </Link>

        {/* Mobile circular Bag+ Quick Shop trigger */}
        <button
          type="button"
          className="ms-mobile-quickshop-btn"
          onClick={() => openQuickShop(slot.id)}
          aria-label={`Quick shop ${slot.title}`}
        >
          <ShoppingBag size={16} strokeWidth={1.6} />
        </button>

        {/* Desktop hover Quick Shop bar */}
        <button
          type="button"
          className="ms-desktop-quickshop-bar"
          onClick={() => openQuickShop(slot.id)}
          aria-label={`Quick shop ${slot.title} desktop`}
        >
          {t.quickShop}
        </button>
      </div>

      <div className="ms-product-meta">
        <div className="ms-product-title-row">
          <Link to={`/product/${slot.id}`} className="ms-product-title">
            {displayTitle}
          </Link>
          <button
            type="button"
            className="ms-wishlist-btn"
            onClick={() => toggleWishlist(slot.id)}
            aria-label={wished ? `Remove ${slot.title} from wishlist` : `Save ${slot.title} to wishlist`}
            aria-pressed={wished}
          >
            <Heart
              size={16}
              strokeWidth={1.5}
              fill={wished ? '#041E3A' : 'none'}
              color="#041E3A"
            />
          </button>
        </div>

        <span className="ms-product-collection">{slot.collection}</span>

        {!compact && (
          <div className="ms-swatch-row" aria-label="Color options">
            {slot.swatches.map((swatch, idx) => (
              <button
                key={swatch.id}
                type="button"
                className={`ms-swatch-btn ${activeSwatch === idx ? 'is-active' : ''}`}
                onClick={() => setActiveSwatch(idx)}
                aria-label={`Select color ${swatch.label}`}
                title={translateColor(swatch.label, language)}
                aria-pressed={activeSwatch === idx}
              >
                <span className="ms-swatch-dot" style={{ backgroundColor: swatch.hex }} />
              </button>
            ))}
            {slot.extraColorCount > 0 && (
              <span className="ms-swatch-more">+{slot.extraColorCount}</span>
            )}
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '2px' }}>
          <span
            className="ms-product-price"
            style={{
              marginTop: 0,
              color: slot.originalPriceDisplay ? 'var(--ms-gold-text)' : 'var(--ms-navy)',
            }}
          >
            {effectivePriceDisplay}
          </span>
          {effectiveOrigDisplay && (
            <span
              style={{
                fontSize: '12px',
                color: 'var(--ms-muted)',
                textDecoration: 'line-through',
              }}
            >
              {effectiveOrigDisplay}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};

export interface EditorialSlotProps {
  data: EditorialSlotData;
  minHeight?: string;
  align?: 'center' | 'left';
  valign?: 'bottom' | 'center';
  onAction?: (action: 'film' | 'gift-quiz') => void;
  children?: React.ReactNode;
}

export const EditorialSlot: React.FC<EditorialSlotProps> = ({
  data,
  minHeight = '540px',
  align = 'center',
  valign = 'bottom',
  onAction,
  children,
}) => {
  return (
    <div
      className={`ms-editorial-slot theme-dark ${align === 'center' ? 'align-center' : ''}`}
      style={{
        minHeight,
        justifyContent: valign === 'center' ? 'center' : 'flex-end',
      }}
    >
      <img
        src={data.image}
        alt={data.title}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: data.imagePosition ?? 'center center',
          zIndex: 0,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(10, 16, 25, 0.28) 0%, rgba(10, 16, 25, 0.14) 40%, rgba(10, 16, 25, 0.72) 100%)',
          zIndex: 1,
        }}
      />

      <div className="ms-editorial-content">
        {data.eyebrow && <span className="ms-eyebrow">{data.eyebrow}</span>}
        <h2 className="ms-editorial-title">{data.title}</h2>
        {data.subtitle && <p className="ms-editorial-subtitle">{data.subtitle}</p>}
        <div className="ms-editorial-ctas">
          {data.ctas.map((cta) =>
            cta.action ? (
              <button
                key={cta.label}
                type="button"
                className="ms-link-underline"
                onClick={() => onAction?.(cta.action!)}
              >
                {cta.label}
              </button>
            ) : (
              <Link key={cta.label} to={cta.to} className="ms-link-underline">
                {cta.label}
              </Link>
            )
          )}
        </div>
      </div>
      {children}
    </div>
  );
};
