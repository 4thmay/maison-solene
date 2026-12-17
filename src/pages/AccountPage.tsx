import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CreditCard, MapPin, Package, ShieldCheck, User } from 'lucide-react';
import { getSlotById, getSlotsByDepartment } from '../data/slots';
import { useStore } from '../context/StoreContext';
import { BrandLogo } from '../components/BrandLogo';
import { ProductSlotCard } from '../components/EmptySlots';

const ACCOUNT_TABS = [
  'Overview',
  'Wishlist',
  'Orders/Returns',
  'MS Wardrobe',
  'Profile',
  'Addresses',
  'Payments',
] as const;

type AccountTab = (typeof ACCOUNT_TABS)[number];

export const AccountPage: React.FC = () => {
  const { accountMode, setAccountMode, wishlistIds } = useStore();
  const [activeTab, setActiveTab] = useState<AccountTab>('Overview');
  const [authMsg, setAuthMsg] = useState('');

  const wishedSlots = wishlistIds
    .map((id) => getSlotById(id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));
  const recentlyViewed = getSlotsByDepartment('women').slice(0, 4);

  return (
    <main className="ms-page-offset">
      {/* Subtle Preview Mode Switcher */}
      <div
        style={{
          background: 'var(--ms-surface)',
          borderBottom: '1px solid var(--ms-border)',
          paddingBlock: '10px',
        }}
      >
        <div
          className="ms-container"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}
        >
          <span className="ms-eyebrow" style={{ color: 'var(--ms-muted)' }}>
            ACCOUNT UI PREVIEW MODE
          </span>
          <div style={{ display: 'inline-flex', gap: '8px' }}>
            <button
              type="button"
              className={`ms-pill ms-pill-outline ${accountMode === 'member' ? 'is-active' : ''}`}
              style={{ minHeight: '32px', fontSize: '12px', paddingInline: '14px' }}
              onClick={() => setAccountMode('member')}
            >
              Member Dashboard View
            </button>
            <button
              type="button"
              className={`ms-pill ms-pill-outline ${accountMode === 'guest' ? 'is-active' : ''}`}
              style={{ minHeight: '32px', fontSize: '12px', paddingInline: '14px' }}
              onClick={() => setAccountMode('guest')}
            >
              Guest Sign-In View
            </button>
          </div>
        </div>
      </div>

      {/* GUEST SIGN-IN / CREATE ACCOUNT SCREEN */}
      {accountMode === 'guest' ? (
        <div className="ms-container" style={{ paddingBlock: '48px 72px', maxWidth: '980px' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
            <BrandLogo variant="lockup" size="md" />
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '40px',
            }}
          >
            {/* Sign In */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setAccountMode('member');
              }}
              style={{ border: '1px solid var(--ms-border)', padding: '32px 28px' }}
            >
              <h1 className="ms-serif" style={{ fontSize: '30px', marginBottom: '8px' }}>
                Sign In
              </h1>
              <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '24px' }}>
                Access your saved product slots, private appointments, and order archive.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <input type="email" placeholder="Email Address" className="ms-input" required />
                <input type="password" placeholder="Password" className="ms-input" required />
                <button type="submit" className="ms-btn-primary ms-btn-full">
                  SIGN IN
                </button>
              </div>
            </form>

            {/* Create Account */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setAuthMsg('Account UI preview created — switching to Member Dashboard.');
                setAccountMode('member');
              }}
              style={{ background: 'var(--ms-surface)', padding: '32px 28px' }}
            >
              <h2 className="ms-serif" style={{ fontSize: '30px', marginBottom: '8px' }}>
                Create an Account
              </h2>
              <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '20px' }}>
                Enjoy complimentary shipping, personalized wardrobe curation, and early access to
                seasonal Maison Solène collections.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <input type="text" placeholder="Full Name" className="ms-input" required />
                <input type="email" placeholder="Email Address" className="ms-input" required />
                <input type="password" placeholder="Create Password" className="ms-input" required />
                <button type="submit" className="ms-btn-outline ms-btn-full">
                  CREATE ACCOUNT
                </button>
              </div>
              {authMsg && <p style={{ fontSize: '12px', marginTop: '10px' }}>{authMsg}</p>}
            </form>
          </div>
        </div>
      ) : (
        /* MEMBER DASHBOARD VIEW (Ralph Lauren /pplp/account structure) */
        <div>
          <section className="ms-account-hero">
            <div className="ms-container">
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px', flexWrap: 'wrap' }}>
                <h1 className="ms-serif" style={{ fontSize: 'clamp(32px, 4.5vw, 44px)' }}>
                  Welcome back, Guest
                </h1>
                <button
                  type="button"
                  onClick={() => setAccountMode('guest')}
                  style={{ fontSize: '12px', textDecoration: 'underline' }}
                >
                  Sign Out
                </button>
              </div>

              <div className="ms-account-tabs" role="tablist" aria-label="Account sections">
                {ACCOUNT_TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    aria-pressed={activeTab === tab}
                    className={`ms-account-tab ${activeTab === tab ? 'is-active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <div className="ms-container" style={{ paddingBlock: '32px 64px' }}>
            {activeTab === 'Overview' && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
                  gap: '28px',
                }}
              >
                {/* Left Card: Your Next Purchase */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '14px' }}>
                    <h2 className="ms-serif" style={{ fontSize: '26px' }}>
                      Your Next Purchase
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('Orders/Returns')}
                      style={{ fontSize: '12px', textDecoration: 'underline' }}
                    >
                      View All Orders
                    </button>
                  </div>

                  <div
                    style={{
                      border: '1px solid var(--ms-border)',
                      padding: '44px 24px',
                      textAlign: 'center',
                      background: 'var(--ms-canvas)',
                    }}
                  >
                    <Package size={28} strokeWidth={1.3} style={{ marginInline: 'auto', marginBottom: '12px' }} />
                    <h3 className="ms-serif" style={{ fontSize: '26px', marginBottom: '8px' }}>
                      No Recent Orders
                    </h3>
                    <p style={{ fontSize: '13px', color: 'var(--ms-muted)', maxWidth: '340px', marginInline: 'auto', marginBottom: '22px' }}>
                      There&apos;s no order history for you at this time. Start exploring Maison Solène
                      collections below.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
                      <Link to="/category/men" className="ms-pill">
                        MENS
                      </Link>
                      <Link to="/category/women" className="ms-pill">
                        WOMENS
                      </Link>
                      <Link to="/category/kids-baby" className="ms-pill">
                        KIDS &amp; BABY
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Right Card: My Profile with Circular Maison Solène Logo Crest */}
                <div>
                  <h2 className="ms-serif" style={{ fontSize: '26px', marginBottom: '14px' }}>
                    My Profile
                  </h2>
                  <div
                    style={{
                      border: '1px solid var(--ms-border)',
                      padding: '32px 24px',
                      textAlign: 'center',
                      background: 'var(--ms-canvas)',
                    }}
                  >
                    <div
                      style={{
                        width: '124px',
                        height: '124px',
                        borderRadius: '999px',
                        border: '6px solid var(--ms-border)',
                        marginInline: 'auto',
                        marginBottom: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '12px',
                        background: '#FFFFFF',
                      }}
                    >
                      <BrandLogo variant="lockup" size="sm" />
                    </div>
                    <p className="ms-eyebrow" style={{ color: 'var(--ms-muted)' }}>
                      YOUR PROFILE IS
                    </p>
                    <p style={{ fontSize: '18px', fontWeight: 600, marginBlock: '4px 8px' }}>
                      0% COMPLETE
                    </p>
                    <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginBottom: '20px' }}>
                      Edit your profile at any time to personalize your Maison Solène experience.
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {[
                        { label: 'ADD PROFILE DETAILS', tab: 'Profile' as AccountTab },
                        { label: 'ADD ADDRESS', tab: 'Addresses' as AccountTab },
                        { label: 'ADD MY STYLE', tab: 'MS Wardrobe' as AccountTab },
                      ].map((row) => (
                        <button
                          key={row.label}
                          type="button"
                          onClick={() => setActiveTab(row.tab)}
                          style={{
                            width: '100%',
                            minHeight: '46px',
                            paddingInline: '16px',
                            background: 'var(--ms-surface)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            fontSize: '11px',
                            fontWeight: 600,
                            letterSpacing: '0.12em',
                          }}
                        >
                          <span>{row.label}</span>
                          <span
                            style={{
                              width: '16px',
                              height: '16px',
                              borderRadius: '999px',
                              border: '1.5px solid var(--ms-navy)',
                            }}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Wishlist' && (
              <div>
                <h2 className="ms-serif" style={{ fontSize: '28px', marginBottom: '18px' }}>
                  Saved Product Slots ({wishedSlots.length})
                </h2>
                {wishedSlots.length === 0 ? (
                  <p style={{ color: 'var(--ms-muted)' }}>
                    Tap the heart icon on any empty product slot to save it here.
                  </p>
                ) : (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                      gap: '12px',
                    }}
                  >
                    {wishedSlots.map((slot) => (
                      <ProductSlotCard key={slot.id} slot={slot} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'Orders/Returns' && (
              <div style={{ border: '1px solid var(--ms-border)', padding: '36px 24px', textAlign: 'center' }}>
                <Package size={26} strokeWidth={1.4} style={{ marginInline: 'auto', marginBottom: '10px' }} />
                <h2 className="ms-serif" style={{ fontSize: '26px', marginBottom: '8px' }}>
                  Orders &amp; Returns
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--ms-muted)' }}>
                  Your completed Maison Solène orders and complimentary return labels will appear here.
                </p>
              </div>
            )}

            {activeTab === 'MS Wardrobe' && (
              <div style={{ border: '1px solid var(--ms-border)', padding: '36px 24px' }}>
                <h2 className="ms-serif" style={{ fontSize: '26px', marginBottom: '10px' }}>
                  MS Wardrobe Archive
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '20px' }}>
                  Curated digital wardrobe pairing recommendations based on your preferred silhouettes.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '12px' }}>
                  {recentlyViewed.map((slot) => (
                    <ProductSlotCard key={slot.id} slot={slot} compact />
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'Profile' && (
              <div style={{ maxWidth: '540px', border: '1px solid var(--ms-border)', padding: '28px' }}>
                <h2 className="ms-serif" style={{ fontSize: '26px', marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <User size={20} strokeWidth={1.5} />
                  <span>Personal Profile</span>
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <input type="text" placeholder="First Name" className="ms-input" />
                  <input type="text" placeholder="Last Name" className="ms-input" />
                  <input type="email" placeholder="Email Address" className="ms-input" />
                  <button type="button" className="ms-btn-primary">
                    SAVE PROFILE (PREVIEW)
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'Addresses' && (
              <div style={{ maxWidth: '540px', border: '1px solid var(--ms-border)', padding: '28px' }}>
                <h2 className="ms-serif" style={{ fontSize: '26px', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <MapPin size={20} strokeWidth={1.5} />
                  <span>Saved Addresses</span>
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '16px' }}>
                  No shipping addresses saved yet.
                </p>
                <Link to="/checkout" className="ms-btn-outline">
                  ADD ADDRESS AT CHECKOUT
                </Link>
              </div>
            )}

            {activeTab === 'Payments' && (
              <div style={{ maxWidth: '540px', border: '1px solid var(--ms-border)', padding: '28px' }}>
                <h2 className="ms-serif" style={{ fontSize: '26px', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CreditCard size={20} strokeWidth={1.5} />
                  <span>Payment Methods</span>
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--ms-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ShieldCheck size={16} />
                  <span>Encrypted payment storage will connect when e-commerce backend is active.</span>
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
};
