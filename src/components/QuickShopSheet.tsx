import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../data/slots';
import { useStore } from '../context/StoreContext';
import {
  UI_TEXT,
  translateColor,
  translateDepartment,
  translateProductDescription,
  translateProductTitle,
  translateSubcategory,
} from '../i18n/translations';
import { SlideDrawer } from './SlideDrawer';

export const QuickShopSheet: React.FC = () => {
  const { activeOverlay, closeOverlay, quickShopSlotId, addToBag, language, getEffectiveSlotById, getProductStock } = useStore();
  const t = UI_TEXT[language];
  const isOpen = activeOverlay === 'quick-shop';
  const slot = getEffectiveSlotById(quickShopSlotId ?? undefined);

  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [sizeError, setSizeError] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setSelectedColor(0);
    setSelectedSize(slot?.sizes.length === 1 ? slot.sizes[0] : '');
    setSizeError(false);
  }, [isOpen, quickShopSlotId, slot]);

  if (!isOpen || !slot) return null;

  const activeSwatch = slot.swatches[selectedColor] ?? slot.swatches[0];
  const currentStock = getProductStock(slot.id);
  const isOutOfStock = currentStock <= 0;
  const priceText = formatPrice(slot.price, language);
  const origText = slot.originalPrice ? formatPrice(slot.originalPrice, language) : undefined;

  const handleAdd = () => {
    if (isOutOfStock) return;
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    addToBag(slot.id, selectedSize, activeSwatch.label, activeSwatch.hex, true);
  };

  return (
    <SlideDrawer
      open={isOpen}
      onClose={closeOverlay}
      title={language === 'vi' ? 'Mua Nhanh' : 'Quick Shop'}
      side="right"
      size="md"
      ariaLabel="Quick Shop"
      footer={
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button
            type="button"
            className="ms-btn-primary ms-btn-full"
            disabled={isOutOfStock}
            style={isOutOfStock ? { opacity: 0.55, cursor: 'not-allowed' } : undefined}
            onClick={handleAdd}
          >
            {isOutOfStock
              ? language === 'vi'
                ? 'HẾT HÀNG'
                : 'OUT OF STOCK'
              : `${t.addToBag} · ${priceText}`}
          </button>
          <Link
            to={`/product/${slot.id}`}
            onClick={closeOverlay}
            style={{
              textAlign: 'center',
              fontSize: '12px',
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
              paddingBlock: '6px',
            }}
          >
            {t.viewFullDetails}
          </Link>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '112px 1fr',
            gap: '16px',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              aspectRatio: '4 / 5',
              background: 'var(--ms-stone)',
              border: '1px solid var(--ms-stone-border)',
              overflow: 'hidden',
            }}
          >
            <img
              src={activeSwatch.image ?? slot.image}
              alt={`${slot.title} — ${activeSwatch.label}`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: activeSwatch.imagePosition ?? slot.imagePosition ?? 'center 18%',
              }}
            />
          </div>

          <div>
            <p className="ms-eyebrow" style={{ color: 'var(--ms-muted)' }}>
              {translateDepartment(slot.department, slot.departmentLabel, language)} ·{' '}
              {translateSubcategory(slot.subcategory, slot.subcategoryLabel, language)}
            </p>
            <h3 className="ms-serif" style={{ fontSize: '22px', marginTop: '4px', lineHeight: 1.2 }}>
              {translateProductTitle(slot.title, language)}
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginTop: '4px' }}>
              {slot.collection}
            </p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '15px', fontWeight: 600 }}>{priceText}</span>
              {origText && (
                <span style={{ fontSize: '12px', color: 'var(--ms-muted)', textDecoration: 'line-through' }}>
                  {origText}
                </span>
              )}
              {isOutOfStock ? (
                <span style={{ fontSize: '11px', fontWeight: 600, color: '#991B1B', background: '#FEF2F2', padding: '2px 7px' }}>
                  {language === 'vi' ? 'Hết hàng' : 'Out of Stock'}
                </span>
              ) : currentStock <= 8 ? (
                <span style={{ fontSize: '11px', fontWeight: 600, color: '#92400E', background: '#FEF3C7', padding: '2px 7px' }}>
                  {language === 'vi' ? `Còn ${currentStock} sp` : `${currentStock} left`}
                </span>
              ) : null}
            </div>
          </div>
        </div>

        <p style={{ fontSize: '13px', color: 'var(--ms-ink-soft)', lineHeight: 1.6 }}>
          {translateProductDescription(slot, language)}
        </p>

        {/* Color Swatches */}
        <div>
          <p className="ms-label" style={{ marginBottom: '10px' }}>
            {t.color}:{' '}
            <span style={{ fontWeight: 400, letterSpacing: 0, textTransform: 'none' }}>
              {translateColor(activeSwatch.label, language)}
            </span>
          </p>
          <div style={{ display: 'flex', gap: '10px' }}>
            {slot.swatches.map((sw, idx) => (
              <button
                key={sw.id}
                type="button"
                className={`ms-swatch-btn ${selectedColor === idx ? 'is-active' : ''}`}
                style={{ width: '28px', height: '28px' }}
                onClick={() => setSelectedColor(idx)}
                aria-label={`Choose color ${sw.label}`}
              >
                <span className="ms-swatch-dot" style={{ backgroundColor: sw.hex }} />
              </button>
            ))}
          </div>
        </div>

        {/* Size Grid */}
        <div>
          <p className="ms-label" style={{ marginBottom: '10px' }}>
            {language === 'vi' ? 'CHỌN KÍCH CỠ' : 'SELECT SIZE'}
          </p>
          <div className="ms-size-grid">
            {slot.sizes.map((sz) => (
              <button
                key={sz}
                type="button"
                className={`ms-size-btn ${selectedSize === sz ? 'is-active' : ''}`}
                onClick={() => {
                  setSelectedSize(sz);
                  setSizeError(false);
                }}
              >
                {sz}
              </button>
            ))}
          </div>
          {sizeError && (
            <p role="alert" style={{ fontSize: '12px', color: 'var(--ms-danger)', marginTop: '8px' }}>
              {t.pleaseSelectSize}
            </p>
          )}
        </div>
      </div>
    </SlideDrawer>
  );
};
