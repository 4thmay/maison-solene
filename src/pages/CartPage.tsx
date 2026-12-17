import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, Heart, Minus, Pencil, Plus, Truck, X } from 'lucide-react';
import { formatPrice, getSlotsByDepartment } from '../data/slots';
import { useStore } from '../context/StoreContext';
import { BrandLogo } from '../components/BrandLogo';
import { ProductSlotCard } from '../components/EmptySlots';

export const CartPage: React.FC = () => {
  const {
    bag,
    bagCount,
    bagSubtotal,
    updateBagQty,
    removeBagItem,
    toggleWishlist,
    isWishlisted,
    openQuickShop,
  } = useStore();
  const [promoOpen, setPromoOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscountPct, setPromoDiscountPct] = useState(0);
  const [promoMsg, setPromoMsg] = useState('');
  const [giftOpen, setGiftOpen] = useState(false);
  const [giftBoxEnabled, setGiftBoxEnabled] = useState(true);

  const recommended = getSlotsByDepartment('gifts').slice(0, 4);
  const discountAmount = bagSubtotal * promoDiscountPct;
  const estimatedTotal = Math.max(0, bagSubtotal - discountAmount);

  return (
    <main className="ms-page-offset">
      <div className="ms-container" style={{ paddingBlock: '32px 64px' }}>
        <h1 className="ms-serif" style={{ fontSize: 'clamp(30px, 4vw, 42px)', marginBottom: '28px' }}>
          Shopping Bag{bagCount > 0 ? ` (${bagCount})` : ''}
        </h1>

        {bag.length === 0 ? (
          <div>
            <div
              style={{
                border: '1px solid var(--ms-border)',
                padding: '56px 24px',
                textAlign: 'center',
                marginBottom: '48px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
                <BrandLogo variant="monogram" tone="gold" size="md" />
              </div>
              <h2 className="ms-serif" style={{ fontSize: '28px', marginBottom: '10px' }}>
                Your Shopping Bag Is Empty
              </h2>
              <p
                style={{
                  fontSize: '14px',
                  color: 'var(--ms-muted)',
                  maxWidth: '420px',
                  marginInline: 'auto',
                  marginBottom: '24px',
                }}
              >
                Discover Maison Solène seasonal cashmere, outerwear, and leather signatures with
                complimentary shipping.
              </p>
              <Link to="/category/women" className="ms-btn-primary">
                CONTINUE SHOPPING
              </Link>
            </div>

            <h2 className="ms-serif" style={{ fontSize: '28px', marginBottom: '20px' }}>
              Recommended For You
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))',
                gap: '12px',
              }}
            >
              {recommended.map((slot) => (
                <ProductSlotCard key={slot.id} slot={slot} />
              ))}
            </div>
          </div>
        ) : (
          <div className="ms-cart-grid">
            {/* LEFT COLUMN: Line items + Signature Gift Box Banner */}
            <div>
              <div style={{ borderTop: '1px solid var(--ms-border)' }}>
                {bag.map((item) => {
                  const wished = isWishlisted(item.slotId);
                  return (
                    <article
                      key={item.key}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '104px 1fr',
                        gap: '20px',
                        paddingBlock: '24px',
                        borderBottom: '1px solid var(--ms-border)',
                      }}
                    >
                      <Link
                        to={`/product/${item.slotId}`}
                        style={{
                          aspectRatio: '4 / 5',
                          background: 'var(--ms-stone)',
                          border: '1px solid var(--ms-stone-border)',
                          overflow: 'hidden',
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            objectPosition: item.imagePosition ?? 'center top',
                          }}
                        />
                      </Link>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                          <Link
                            to={`/product/${item.slotId}`}
                            className="ms-serif"
                            style={{ fontSize: '21px', lineHeight: 1.2 }}
                          >
                            {item.title}
                          </Link>

                          <div style={{ display: 'inline-flex', gap: '0px', alignItems: 'center' }}>
                            <button
                              type="button"
                              className="ms-icon-btn"
                              onClick={() => openQuickShop(item.slotId)}
                              aria-label={`Edit ${item.title}`}
                            >
                              <Pencil size={15} strokeWidth={1.5} />
                            </button>
                            <button
                              type="button"
                              className="ms-icon-btn"
                              onClick={() => toggleWishlist(item.slotId)}
                              aria-label={`Save ${item.title} to wishlist`}
                            >
                              <Heart size={15} strokeWidth={1.5} fill={wished ? '#041E3A' : 'none'} />
                            </button>
                            <button
                              type="button"
                              className="ms-icon-btn"
                              onClick={() => removeBagItem(item.key)}
                              aria-label={`Remove ${item.title}`}
                            >
                              <X size={16} strokeWidth={1.5} />
                            </button>
                          </div>
                        </div>

                        <p style={{ fontSize: '12px', color: 'var(--ms-muted)' }}>
                          Color: {item.colorLabel} · Size: {item.size}
                        </p>
                        <p className="ms-slot-micro" style={{ marginBottom: '6px' }}>
                          #{item.sku}
                        </p>

                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            flexWrap: 'wrap',
                            gap: '12px',
                            marginTop: '6px',
                          }}
                        >
                          <div className="ms-qty-stepper">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => updateBagQty(item.key, item.quantity - 1)}
                            >
                              <Minus size={13} />
                            </button>
                            <span>QTY: {item.quantity}</span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => updateBagQty(item.key, item.quantity + 1)}
                            >
                              <Plus size={13} />
                            </button>
                          </div>

                          <span style={{ fontSize: '15px', fontWeight: 600 }}>
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>

                        <p
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '12px',
                            color: 'var(--ms-muted)',
                            marginTop: '8px',
                          }}
                        >
                          <Truck size={14} strokeWidth={1.5} />
                          <span>
                            <strong>Standard Shipping</strong> · Complimentary Delivery
                          </span>
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Signature Maison Solène Navy Gift-Box Banner */}
              <div
                style={{
                  marginTop: '28px',
                  background: 'linear-gradient(95deg, #041e3a 0%, #162b47 100%)',
                  color: '#FFFFFF',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    alignItems: 'center',
                  }}
                >
                  <img
                    src="/images/brand/accessory-scarf-giftbox.jpg"
                    alt="Maison Solène signature navy gift box"
                    style={{ width: '100%', height: '140px', objectFit: 'cover' }}
                  />
                  <div
                    style={{
                      padding: '20px 24px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px',
                      alignItems: 'flex-start',
                    }}
                  >
                    <p className="ms-serif" style={{ fontSize: '21px', lineHeight: 1.25 }}>
                      Add the perfect finishing touch with our signature Maison Solène gift boxes
                    </p>
                    <button
                      type="button"
                      onClick={() => setGiftOpen((g) => !g)}
                      style={{
                        border: '1px solid rgba(255,255,255,0.65)',
                        borderRadius: '999px',
                        padding: '8px 18px',
                        fontSize: '12px',
                        color: '#FFFFFF',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <span>View Gift Options</span>
                      {giftOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                  </div>
                </div>

                {giftOpen && (
                  <div
                    style={{
                      padding: '16px 24px 22px',
                      borderTop: '1px solid rgba(255,255,255,0.16)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      fontSize: '13px',
                    }}
                  >
                    <input
                      id="ms-gift-box-check"
                      type="checkbox"
                      checked={giftBoxEnabled}
                      onChange={(e) => setGiftBoxEnabled(e.target.checked)}
                    />
                    <label htmlFor="ms-gift-box-check">
                      Include Complimentary Deep Navy Gold-Foil Gift Box &amp; Ribbon
                    </label>
                  </div>
                )}
              </div>

              {/* Upsell Carousel */}
              <div style={{ marginTop: '48px' }}>
                <h2 className="ms-serif" style={{ fontSize: '26px', marginBottom: '18px' }}>
                  Gifts &amp; Finishing Touches
                </h2>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
                    gap: '10px',
                  }}
                >
                  {recommended.map((slot) => (
                    <ProductSlotCard key={slot.id} slot={slot} compact />
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Order Summary (#F7F6F4) */}
            <aside
              style={{
                background: 'var(--ms-surface)',
                padding: '28px 24px',
                border: '1px solid var(--ms-border)',
              }}
            >
              <h2
                className="ms-label"
                style={{
                  fontWeight: 600,
                  paddingBottom: '16px',
                  borderBottom: '1px solid var(--ms-border)',
                }}
              >
                ORDER SUMMARY
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingBlock: '18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span>
                    Subtotal ({bagCount} {bagCount === 1 ? 'item' : 'items'})
                  </span>
                  <span>{formatPrice(bagSubtotal)}</span>
                </div>
                {promoDiscountPct > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--ms-success)' }}>
                    <span>Promo (SOLENE10 · 10%)</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span>Standard Shipping</span>
                  <span>Free</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '16px',
                    fontWeight: 600,
                    paddingTop: '10px',
                    borderTop: '1px solid var(--ms-border)',
                  }}
                >
                  <span>Estimated Total</span>
                  <span>{formatPrice(estimatedTotal)}</span>
                </div>
                <p style={{ fontSize: '11px', color: 'var(--ms-muted)' }}>
                  Estimated taxes calculated at checkout.
                </p>
              </div>

              {/* Apply Promo Code Accordion */}
              <div style={{ borderTop: '1px solid var(--ms-border)', paddingBlock: '14px' }}>
                <button
                  type="button"
                  onClick={() => setPromoOpen((p) => !p)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '12px',
                    textDecoration: 'underline',
                    textUnderlineOffset: '3px',
                  }}
                >
                  <span>Apply Promo Code</span>
                  {promoOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>

                {promoOpen && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const clean = promoCode.trim().toUpperCase();
                      if (clean === 'SOLENE10') {
                        setPromoDiscountPct(0.1);
                        setPromoMsg('SOLENE10 applied — 10% privilege deducted.');
                      } else if (clean) {
                        setPromoDiscountPct(0);
                        setPromoMsg('Try code SOLENE10 for a 10% welcome privilege.');
                      }
                    }}
                    style={{ display: 'flex', gap: '8px', marginTop: '12px' }}
                  >
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Enter promo code (SOLENE10)"
                      className="ms-input"
                    />
                    <button type="submit" className="ms-btn-outline" style={{ paddingInline: '14px' }}>
                      APPLY
                    </button>
                  </form>
                )}
                {promoMsg && <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginTop: '8px' }}>{promoMsg}</p>}
              </div>

              {/* Complimentary Shipping Progress Bar */}
              <div style={{ paddingBlock: '16px', borderTop: '1px solid var(--ms-border)', textAlign: 'center' }}>
                <p style={{ fontSize: '12px', fontWeight: 500, marginBottom: '10px' }}>
                  You Qualify For Complimentary Shipping
                </p>
                <div style={{ height: '4px', background: 'var(--ms-navy)', borderRadius: '999px' }} />
              </div>

              {/* CTAs */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '14px' }}>
                <Link to="/checkout" className="ms-btn-primary ms-btn-full">
                  PROCEED TO CHECKOUT
                </Link>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    fontSize: '11px',
                    color: 'var(--ms-muted)',
                  }}
                >
                  <span style={{ flex: 1, height: '1px', background: 'var(--ms-border)' }} />
                  <span>Or</span>
                  <span style={{ flex: 1, height: '1px', background: 'var(--ms-border)' }} />
                </div>

                <Link to="/checkout" className="ms-btn-outline ms-btn-full">
                  EXPRESS CHECKOUT
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
};
