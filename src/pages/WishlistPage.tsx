import React from 'react';
import { Link } from 'react-router-dom';
import { getSlotById, getSlotsByDepartment } from '../data/slots';
import { useStore } from '../context/StoreContext';
import { UI_TEXT } from '../i18n/translations';
import { ProductSlotCard } from '../components/EmptySlots';

export const WishlistPage: React.FC = () => {
  const { wishlistIds, openQuickShop, language } = useStore();
  const t = UI_TEXT[language];
  const savedSlots = wishlistIds
    .map((id) => getSlotById(id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const suggestions = getSlotsByDepartment('women').slice(0, 4);

  return (
    <main className="ms-page-offset">
      <div className="ms-container" style={{ paddingBlock: '36px 64px' }}>
        <h1 className="ms-serif" style={{ fontSize: 'clamp(30px, 4vw, 42px)', marginBottom: '8px' }}>
          {t.wishlistTitle} ({savedSlots.length})
        </h1>
        <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '28px' }}>
          {t.wishlistSub}
        </p>

        {savedSlots.length === 0 ? (
          <div
            style={{
              border: '1px solid var(--ms-border)',
              padding: '48px 24px',
              textAlign: 'center',
              marginBottom: '48px',
            }}
          >
            <h2 className="ms-serif" style={{ fontSize: '26px', marginBottom: '10px' }}>
              {t.wishlistEmpty}
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '20px' }}>
              {t.wishlistEmptySub}
            </p>
            <Link to="/category/women" className="ms-btn-primary">
              {t.exploreCollections}
            </Link>
          </div>
        ) : (
          <div className="ms-plp-grid" style={{ marginBottom: '48px' }}>
            {savedSlots.map((slot) => (
              <div key={slot.id} style={{ display: 'flex', flexDirection: 'column' }}>
                <ProductSlotCard slot={slot} />
                <button
                  type="button"
                  className="ms-btn-outline ms-btn-full"
                  style={{ minHeight: '42px', marginTop: '-8px' }}
                  onClick={() => openQuickShop(slot.id)}
                >
                  {t.moveToBag}
                </button>
              </div>
            ))}
          </div>
        )}

        <h2 className="ms-serif" style={{ fontSize: '28px', marginBottom: '18px' }}>
          {t.recommendedForYou}
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))',
            gap: '12px',
          }}
        >
          {suggestions.map((slot) => (
            <ProductSlotCard key={slot.id} slot={slot} />
          ))}
        </div>
      </div>
    </main>
  );
};
