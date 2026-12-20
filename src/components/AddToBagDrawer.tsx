import React from 'react';
import { Link } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import { formatPrice, getSlotById, getSlotsByDepartment } from '../data/slots';
import { useStore } from '../context/StoreContext';
import { UI_TEXT, translateColor, translateProductTitle } from '../i18n/translations';
import { SlideDrawer } from './SlideDrawer';

export const AddToBagDrawer: React.FC = () => {
  const { activeOverlay, closeOverlay, lastAddedItem, bagCount, bagSubtotal, openQuickShop, language } = useStore();
  const t = UI_TEXT[language];
  const isOpen = activeOverlay === 'add-to-bag';

  if (!isOpen) return null;

  const addedSlot = lastAddedItem ? getSlotById(lastAddedItem.slotId) : undefined;
  const completeLookSlots = getSlotsByDepartment(addedSlot?.department ?? 'women')
    .filter((s) => s.id !== lastAddedItem?.slotId)
    .slice(0, 3);

  return (
    <SlideDrawer
      open={isOpen}
      onClose={closeOverlay}
      side="right"
      size="wide"
      hideHeader
      ariaLabel="Item Added to Bag"
    >
      <div className="ms-bag-drawer-split" style={{ margin: '-20px', minHeight: '100%' }}>
        {/* Left Complete the Look Cross-Sell Column (#F7F6F4) — below confirmation on mobile */}
        <aside
          data-testid="bag-drawer-ctl"
          className="ms-bag-drawer-ctl"
          style={{
            background: 'var(--ms-surface)',
            padding: '28px 20px',
            borderRight: '1px solid var(--ms-border)',
          }}
        >
          <h3 className="ms-serif" style={{ fontSize: '22px', textAlign: 'center', marginBottom: '20px' }}>
            {language === 'vi' ? 'Phối Đồ Hoàn Hảo' : 'Complete the Look'}
          </h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
              gap: '16px',
            }}
          >
            {completeLookSlots.map((slot) => (
              <button
                key={slot.id}
                type="button"
                onClick={() => openQuickShop(slot.id)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '4 / 5',
                    background: 'var(--ms-stone)',
                    border: '1px solid var(--ms-stone-border)',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={slot.image}
                    alt={slot.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: slot.imagePosition ?? 'center top',
                    }}
                  />
                </div>
                <span className="ms-serif" style={{ fontSize: '15px', lineHeight: 1.2 }}>
                  {translateProductTitle(slot.title, language)}
                </span>
                <span style={{ fontSize: '12px', color: 'var(--ms-muted)' }}>{formatPrice(slot.price, language)}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Right Confirmation Panel — FIRST on mobile so CTA is above the fold */}
        <div
          data-testid="bag-drawer-confirm"
          className="ms-bag-drawer-confirm"
          style={{
            padding: '24px 28px 36px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="ms-icon-btn"
                onClick={closeOverlay}
                aria-label="Close bag confirmation"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                marginBottom: '24px',
              }}
            >
              <span
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '999px',
                  background: 'var(--ms-navy)',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Check size={15} strokeWidth={2.2} />
              </span>
              <h2 className="ms-serif" style={{ fontSize: '28px' }}>
                {t.itemAdded}
              </h2>
            </div>

            {lastAddedItem && (
              <div style={{ maxWidth: '300px', marginInline: 'auto' }}>
                <div
                  style={{
                    aspectRatio: '4 / 5',
                    background: 'var(--ms-stone)',
                    border: '1px solid var(--ms-stone-border)',
                    overflow: 'hidden',
                    marginBottom: '16px',
                  }}
                >
                  <img
                    src={lastAddedItem.image}
                    alt={lastAddedItem.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: lastAddedItem.imagePosition ?? 'center top',
                    }}
                  />
                </div>

                <p style={{ fontSize: '12px', color: 'var(--ms-muted)' }}>
                  {lastAddedItem.collection}
                </p>
                <p className="ms-serif" style={{ fontSize: '20px', marginTop: '2px', lineHeight: 1.2 }}>
                  {translateProductTitle(lastAddedItem.title, language)}
                </p>
                <p style={{ fontSize: '13px', marginTop: '8px' }}>
                  {language === 'vi' ? 'Màu sắc' : 'Color'}: {translateColor(lastAddedItem.colorLabel, language)}
                </p>
                <p style={{ fontSize: '13px', marginTop: '2px' }}>
                  {language === 'vi' ? 'Kích cỡ' : 'Size'}: {lastAddedItem.size}
                </p>
                <p style={{ fontSize: '15px', fontWeight: 600, marginTop: '8px' }}>
                  {formatPrice(lastAddedItem.price, language)}
                </p>
              </div>
            )}
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              paddingTop: '20px',
              borderTop: '1px solid var(--ms-border)',
              marginTop: '24px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px' }}>
              <span>
                {language === 'vi' ? `Tạm tính giỏ hàng (${bagCount})` : `Bag Subtotal (${bagCount})`}
              </span>
              <strong>{formatPrice(bagSubtotal, language)}</strong>
            </div>
            <Link to="/cart" onClick={closeOverlay} className="ms-btn-primary ms-btn-full">
              {language === 'vi' ? `THANH TOÁN (${bagCount})` : `CHECKOUT (${bagCount})`}
            </Link>
            <button
              type="button"
              className="ms-btn-outline ms-btn-full"
              onClick={closeOverlay}
            >
              {t.continueShopping}
            </button>
          </div>
        </div>
      </div>
    </SlideDrawer>
  );
};
