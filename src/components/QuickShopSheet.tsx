import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getSlotById } from '../data/slots';
import { useStore } from '../context/StoreContext';
import { SlideDrawer } from './SlideDrawer';
import { BrandLogo } from './BrandLogo';

export const QuickShopSheet: React.FC = () => {
  const { activeOverlay, closeOverlay, quickShopSlotId, addToBag } = useStore();
  const isOpen = activeOverlay === 'quick-shop';
  const slot = getSlotById(quickShopSlotId ?? undefined);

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

  const handleAdd = () => {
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
      title="Quick Shop"
      side="right"
      size="md"
      ariaLabel="Quick Shop"
      footer={
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button type="button" className="ms-btn-primary ms-btn-full" onClick={handleAdd}>
            ADD TO BAG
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
            View Full Product Details
          </Link>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Empty slot preview */}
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
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
            }}
          >
            <BrandLogo variant="monogram" tone="gold" size="sm" />
            <span className="ms-slot-micro">SLOT {String(slot.slotNumber).padStart(2, '0')}</span>
          </div>

          <div>
            <p className="ms-eyebrow" style={{ color: 'var(--ms-muted)' }}>
              {slot.departmentLabel} · {slot.subcategoryLabel}
            </p>
            <h3 className="ms-serif" style={{ fontSize: '24px', marginTop: '4px' }}>
              {slot.title}
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginTop: '2px' }}>
              {slot.collection}
            </p>
            <p style={{ fontSize: '15px', fontWeight: 500, marginTop: '10px' }}>{slot.priceDisplay}</p>
          </div>
        </div>

        {/* Color Swatches */}
        <div>
          <p className="ms-label" style={{ marginBottom: '10px' }}>
            COLOR: <span style={{ fontWeight: 400, letterSpacing: 0, textTransform: 'none' }}>{activeSwatch.label}</span>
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
            SELECT SIZE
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
              Please select a size before adding this slot to your bag.
            </p>
          )}
        </div>
      </div>
    </SlideDrawer>
  );
};
