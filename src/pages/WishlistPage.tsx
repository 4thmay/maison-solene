import React from 'react';
import { Link } from 'react-router-dom';
import { getSlotById, getSlotsByDepartment } from '../data/slots';
import { useStore } from '../context/StoreContext';
import { ProductSlotCard } from '../components/EmptySlots';

export const WishlistPage: React.FC = () => {
  const { wishlistIds, openQuickShop } = useStore();
  const savedSlots = wishlistIds
    .map((id) => getSlotById(id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const suggestions = getSlotsByDepartment('women').slice(0, 4);

  return (
    <main className="ms-page-offset">
      <div className="ms-container" style={{ paddingBlock: '36px 64px' }}>
        <h1 className="ms-serif" style={{ fontSize: 'clamp(30px, 4vw, 42px)', marginBottom: '8px' }}>
          Wishlist ({savedSlots.length})
        </h1>
        <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '28px' }}>
          Your saved Maison Solène empty product slots across every department.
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
              Your Wishlist Is Empty
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '20px' }}>
              Tap the heart icon on any slot while browsing to curate your personal wishlist.
            </p>
            <Link to="/category/women" className="ms-btn-primary">
              EXPLORE COLLECTIONS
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
                  MOVE TO BAG
                </button>
              </div>
            ))}
          </div>
        )}

        <h2 className="ms-serif" style={{ fontSize: '28px', marginBottom: '18px' }}>
          Suggested Slots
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
