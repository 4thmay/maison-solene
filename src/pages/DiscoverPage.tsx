import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BRAND_CRAFTSMANSHIP_ASSETS } from '../data/brandAssets';
import { useStore } from '../context/StoreContext';

const DISCOVER_TABS = [
  "What's New",
  "Men's World",
  "Women's World",
  'Solène Home',
  'Our Story',
  'Craftsmanship',
  'Boutiques',
];

const DISCOVER_TABS_VI: Record<string, string> = {
  "What's New": 'Có Gì Mới',
  "Men's World": 'Thế Giới Nam',
  "Women's World": 'Thế Giới Nữ',
  'Solène Home': 'Solène Home',
  'Our Story': 'Câu Chuyện Nhà Mốt',
  Craftsmanship: 'Nghệ Thuật Chế Tác',
  Boutiques: 'Cửa Hàng Flagship',
};

const ASSET_CAT_VI: Record<string, string> = {
  All: 'Tất Cả',
  Apparel: 'Trang Phục',
  Accessories: 'Phụ Kiện',
  Packaging: 'Hộp Quà',
};

const CAMPAIGN_CARDS = [
  {
    id: 'c1',
    slotTag: 'FALL / HOLIDAY 2026',
    slotTagVi: 'THU / LỄ HỘI 2026',
    title: 'Fall/Holiday 2026',
    titleVi: 'Thu / Lễ Hội 2026',
    image: '/images/catalog/men-overcoat-14805265.jpg',
    to: '/category/women',
  },
  {
    id: 'c2',
    slotTag: 'SIGNATURE GIFTING',
    slotTagVi: 'QUÀ TẶNG BIỂU TƯỢNG',
    title: 'The Gift Guide',
    titleVi: 'Cẩm Nang Quà Tặng',
    image: '/images/products/hero-signature-gifting.jpg',
    to: '/category/gifts',
  },
  {
    id: 'c3',
    slotTag: 'THE ATELIER',
    slotTagVi: 'XƯỞNG CHẾ TÁC',
    title: 'Atelier Craftsmanship',
    titleVi: 'Nghệ Thuật Chế Tác',
    image: '/images/brand/apparel-buttons-buckle.jpg',
    to: '/info/craftsmanship',
  },
  {
    id: 'c4',
    slotTag: 'MENSWEAR',
    slotTagVi: 'THỜI TRANG NAM',
    title: 'Timeless Silhouettes',
    titleVi: 'Phom Dáng Vượt Thời Gian',
    image: '/images/catalog/men-overcoat-24838994.jpg',
    to: '/category/men',
  },
];

export const DiscoverPage: React.FC = () => {
  const { language } = useStore();
  const [activeSubNav, setActiveSubNav] = useState(DISCOVER_TABS[0]);
  const [assetFilter, setAssetFilter] = useState<'All' | 'Apparel' | 'Accessories' | 'Packaging'>('All');
  const trackRef = useRef<HTMLDivElement>(null);

  const visibleAssets =
    assetFilter === 'All'
      ? BRAND_CRAFTSMANSHIP_ASSETS
      : BRAND_CRAFTSMANSHIP_ASSETS.filter((a) => a.category === assetFilter);

  return (
    <main>
      {/* Full-Bleed Dark Campaign Backdrop */}
      <section className="ms-discover-hero">
        <div className="ms-container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '36px',
              alignItems: 'center',
            }}
          >
            <div style={{ maxWidth: '380px' }}>
              <span className="ms-eyebrow" style={{ color: 'var(--ms-gold-light)' }}>
                {language === 'vi'
                  ? 'KHÁM PHÁ · THẾ GIỚI MAISON SOLÈNE'
                  : 'DISCOVER · THE WORLD OF MAISON SOLÈNE'}
              </span>
              <h1 className="ms-serif" style={{ fontSize: 'clamp(38px, 5vw, 56px)', marginBlock: '10px 14px' }}>
                {language === 'vi' ? DISCOVER_TABS_VI[activeSubNav] ?? activeSubNav : activeSubNav}
              </h1>
              <p style={{ fontSize: '14px', lineHeight: 1.7, opacity: 0.84 }}>
                {language === 'vi'
                  ? 'Những chiến dịch mới nhất, phom dáng kiến trúc và câu chuyện chế tác thủ công từ Thế Giới Maison Solène.'
                  : 'The latest campaigns, architectural silhouettes, and craftsmanship stories from the World of Maison Solène.'}
              </p>
              <div style={{ display: 'inline-flex', gap: '10px', marginTop: '24px' }}>
                <button
                  type="button"
                  className="ms-carousel-arrow"
                  aria-label="Previous campaign"
                  onClick={() => trackRef.current?.scrollBy({ left: -340, behavior: 'smooth' })}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="ms-carousel-arrow"
                  aria-label="Next campaign"
                  onClick={() => trackRef.current?.scrollBy({ left: 340, behavior: 'smooth' })}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div ref={trackRef} className="ms-hscroll" style={{ gap: '16px' }}>
              {CAMPAIGN_CARDS.map((card) => (
                <Link
                  key={card.id}
                  to={card.to}
                  style={{
                    flex: '0 0 min(78vw, 330px)',
                    scrollSnapAlign: 'start',
                    aspectRatio: '3 / 4',
                    position: 'relative',
                    background: '#17202d',
                    border: '1px solid rgba(255,255,255,0.14)',
                    padding: '28px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={card.image}
                    alt={card.title}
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
                        'linear-gradient(180deg, rgba(10,16,25,0.08) 0%, rgba(10,16,25,0.74) 100%)',
                    }}
                  />
                  <span
                    className="ms-eyebrow"
                    style={{ position: 'relative', zIndex: 1, color: 'var(--ms-gold-light)' }}
                  >
                    {language === 'vi' ? card.slotTagVi : card.slotTag}
                  </span>
                  <h2 className="ms-serif" style={{ fontSize: '30px', position: 'relative', zIndex: 1, marginTop: '4px' }}>
                    {language === 'vi' ? card.titleVi : card.title}
                  </h2>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Bottom Discover Sub-Nav */}
      <nav className="ms-discover-bottom-bar" aria-label="Discover sections">
        <div className="ms-container">
          <div className="ms-hscroll" style={{ gap: '28px', paddingBlock: '16px' }}>
            {DISCOVER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveSubNav(tab)}
                className="ms-serif"
                style={{
                  fontSize: '18px',
                  color: '#FFFFFF',
                  opacity: activeSubNav === tab ? 1 : 0.6,
                  borderBottom: activeSubNav === tab ? '1px solid #C8A86B' : '1px solid transparent',
                  paddingBottom: '4px',
                  whiteSpace: 'nowrap',
                }}
              >
                {language === 'vi' ? DISCOVER_TABS_VI[tab] ?? tab : tab}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Brand Identity & Logo Signature Showcase */}
      <section className="ms-container" style={{ paddingBlock: '64px 32px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            marginBottom: '28px',
          }}
        >
          <div>
            <span className="ms-eyebrow" style={{ color: 'var(--ms-gold-text)' }}>
              {language === 'vi' ? 'CHI TIẾT KIM LOẠI & MONOGRAM MS' : 'SIGNATURE HARDWARE & MONOGRAM'}
            </span>
            <h2 className="ms-serif" style={{ fontSize: 'clamp(30px, 4vw, 42px)', marginTop: '6px' }}>
              {language === 'vi' ? 'Nghệ Thuật Chế Tác Logo Maison Solène' : 'Maison Solène Logo Craftsmanship'}
            </h2>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {(['All', 'Apparel', 'Accessories', 'Packaging'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                className={`ms-pill ms-pill-outline ${assetFilter === cat ? 'is-active' : ''}`}
                style={{ minHeight: '36px', fontSize: '12px' }}
                onClick={() => setAssetFilter(cat)}
              >
                {language === 'vi' ? ASSET_CAT_VI[cat] : cat}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '20px',
          }}
        >
          {visibleAssets.map((asset) => (
            <article key={asset.id} style={{ border: '1px solid var(--ms-border)' }}>
              <img
                src={asset.image}
                alt={asset.title}
                style={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }}
              />
              <div style={{ padding: '18px' }}>
                <span className="ms-eyebrow" style={{ color: 'var(--ms-gold-text)' }}>
                  {language === 'vi' ? ASSET_CAT_VI[asset.category] ?? asset.category : asset.category}
                </span>
                <h3 className="ms-serif" style={{ fontSize: '21px', marginBlock: '6px' }}>
                  {asset.title}
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--ms-muted)', lineHeight: 1.55 }}>
                  {asset.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};
