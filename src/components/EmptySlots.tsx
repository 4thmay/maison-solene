import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import type { EditorialSlotData, ProductSlot } from '../data/slots';
import { useStore } from '../context/StoreContext';
import { BrandLogo } from './BrandLogo';

export interface ProductSlotCardProps {
  slot: ProductSlot;
  compact?: boolean;
}

export const ProductSlotCard: React.FC<ProductSlotCardProps> = ({ slot, compact = false }) => {
  const { isWishlisted, toggleWishlist, openQuickShop } = useStore();
  const [activeSwatch, setActiveSwatch] = useState(0);
  const [hovered, setHovered] = useState(false);

  const wished = isWishlisted(slot.id);
  const slotLabel = `PRODUCT SLOT ${String(slot.slotNumber).padStart(2, '0')}`;

  return (
    <article
      className="ms-product-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={`ms-product-frame ${hovered ? 'is-alt' : ''}`}>
        {slot.badge && <span className="ms-slot-badge">{slot.badge}</span>}

        <Link
          to={`/product/${slot.id}`}
          className="ms-product-frame-link"
          aria-label={`View ${slot.title} (${slot.departmentLabel})`}
        >
          <BrandLogo variant="monogram" tone="gold" size={compact ? 'sm' : 'md'} className="ms-slot-watermark" />
          <span className="ms-slot-micro">{hovered ? `${slotLabel} · ALT VIEW` : slotLabel}</span>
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
          QUICK SHOP
        </button>
      </div>

      <div className="ms-product-meta">
        <div className="ms-product-title-row">
          <Link to={`/product/${slot.id}`} className="ms-product-title">
            {slot.title}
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
          <div className="ms-swatch-row" aria-label="Color placeholder options">
            {slot.swatches.map((swatch, idx) => (
              <button
                key={swatch.id}
                type="button"
                className={`ms-swatch-btn ${activeSwatch === idx ? 'is-active' : ''}`}
                onClick={() => setActiveSwatch(idx)}
                aria-label={`Select color ${swatch.label}`}
                aria-pressed={activeSwatch === idx}
              >
                <span className="ms-swatch-dot" style={{ backgroundColor: swatch.hex }} />
              </button>
            ))}
            <span className="ms-swatch-more">+{slot.extraColorCount}</span>
          </div>
        )}

        <span className="ms-product-price">{slot.priceDisplay}</span>
      </div>
    </article>
  );
};

export interface EditorialSlotProps {
  data: EditorialSlotData;
  minHeight?: string;
  align?: 'center' | 'left';
  onAction?: (action: 'film') => void;
  children?: React.ReactNode;
}

export const EditorialSlot: React.FC<EditorialSlotProps> = ({
  data,
  minHeight = '540px',
  align = 'center',
  onAction,
  children,
}) => {
  const monogramTone = data.theme === 'stone' ? 'navy' : 'gold';

  return (
    <div
      className={`ms-editorial-slot theme-${data.theme} ${align === 'center' ? 'align-center' : ''}`}
      style={{ minHeight }}
    >
      <span className="ms-editorial-tag">{data.slotTag}</span>
      <div className="ms-editorial-bg-mark" aria-hidden="true">
        <BrandLogo variant="monogram" tone={monogramTone} size="lg" />
      </div>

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
