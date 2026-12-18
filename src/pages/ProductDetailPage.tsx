import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Award,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  Ruler,
  Shirt,
  Star,
  Truck,
} from 'lucide-react';
import { formatPrice, getSlotById, getSlotsByDepartment } from '../data/slots';
import { BOUTIQUE_LOCATIONS } from '../data/brandAssets';
import { useStore } from '../context/StoreContext';
import { BrandLogo } from '../components/BrandLogo';
import { ProductSlotCard } from '../components/EmptySlots';
import { SlideDrawer } from '../components/SlideDrawer';

type PdpDrawer = null | 'size-chart' | 'details' | 'shipping' | 'certifications' | 'reviews' | 'store';

const SIZE_TABLE_IN = [
  { size: 'XXS', chest: '31.5"', waist: '24"', hip: '34.5"' },
  { size: 'XS', chest: '33"', waist: '25.5"', hip: '36"' },
  { size: 'S', chest: '35"', waist: '27.5"', hip: '38"' },
  { size: 'M', chest: '37"', waist: '29.5"', hip: '40"' },
  { size: 'L', chest: '40"', waist: '32.5"', hip: '43"' },
  { size: 'XL', chest: '43"', waist: '35.5"', hip: '46"' },
  { size: 'XXL', chest: '46"', waist: '38.5"', hip: '49"' },
];

const SIZE_TABLE_CM = [
  { size: 'XXS', chest: '80 cm', waist: '61 cm', hip: '88 cm' },
  { size: 'XS', chest: '84 cm', waist: '65 cm', hip: '91 cm' },
  { size: 'S', chest: '89 cm', waist: '70 cm', hip: '97 cm' },
  { size: 'M', chest: '94 cm', waist: '75 cm', hip: '102 cm' },
  { size: 'L', chest: '102 cm', waist: '83 cm', hip: '109 cm' },
  { size: 'XL', chest: '109 cm', waist: '90 cm', hip: '117 cm' },
  { size: 'XXL', chest: '117 cm', waist: '98 cm', hip: '124 cm' },
];

export const ProductDetailPage: React.FC = () => {
  const { slotId } = useParams<{ slotId: string }>();
  const slot = getSlotById(slotId);
  const { addToBag, isWishlisted, toggleWishlist, openQuickShop } = useStore();

  const [activeSwatch, setActiveSwatch] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [sizeError, setSizeError] = useState(false);
  const [activeDrawer, setActiveDrawer] = useState<PdpDrawer>(null);
  const [sizeChartTab, setSizeChartTab] = useState<'body' | 'product'>('body');
  const [sizeUnit, setSizeUnit] = useState<'in' | 'cm'>('in');
  const [mobileSlide, setMobileSlide] = useState(1);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [ctlIndex, setCtlIndex] = useState(0);

  const ctaRef = useRef<HTMLDivElement>(null);
  const ctlSectionRef = useRef<HTMLElement>(null);
  const sizeGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveSwatch(0);
    setSelectedSize(slot?.sizes.length === 1 ? slot.sizes[0] : '');
    setSizeError(false);
    setActiveDrawer(null);
    setMobileSlide(1);
    setCtlIndex(0);
  }, [slotId, slot]);

  useEffect(() => {
    const onScroll = () => {
      if (!ctaRef.current) return;
      const rect = ctaRef.current.getBoundingClientRect();
      setShowStickyBar(rect.bottom < 80);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!slot) {
    return (
      <main className="ms-page-offset">
        <div className="ms-container" style={{ paddingBlock: '88px', textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
            <BrandLogo variant="monogram" tone="gold" size="md" />
          </div>
          <h1 className="ms-serif" style={{ fontSize: '36px', marginBottom: '12px' }}>
            Product Not Found
          </h1>
          <p style={{ color: 'var(--ms-muted)', maxWidth: '460px', marginInline: 'auto', marginBottom: '28px' }}>
            The requested Maison Solène piece could not be located in our current collection.
          </p>
          <Link to="/category/women" className="ms-btn-primary">
            EXPLORE COLLECTION
          </Link>
        </div>
      </main>
    );
  }

  const wished = isWishlisted(slot.id);
  const currentSwatch = slot.swatches[activeSwatch] ?? slot.swatches[0];
  const activeColorImg = currentSwatch?.image ?? slot.image;
  const activeColorPos = currentSwatch?.imagePosition ?? slot.imagePosition ?? 'center 18%';
  const deptSlots = getSlotsByDepartment(slot.department);
  const completeLookPool = deptSlots.filter((s) => s.id !== slot.id).slice(0, 5);
  const relatedSlots = deptSlots.filter((s) => s.id !== slot.id).slice(0, 4);
  const galleryFrames = [
    { src: activeColorImg, label: `${currentSwatch.label} — Full View`, position: activeColorPos, scale: 1 },
    { src: activeColorImg, label: `${currentSwatch.label} — Upper Silhouette & MS Crest`, position: 'center 34%', scale: 1.38 },
    { src: activeColorImg, label: `${currentSwatch.label} — Tailoring & Drape`, position: 'center 56%', scale: 1.44 },
    { src: activeColorImg, label: `${currentSwatch.label} — Fabric & Finish Detail`, position: 'center 42%', scale: 1.62 },
  ];

  const handleAddToBag = () => {
    if (!selectedSize) {
      setSizeError(true);
      sizeGridRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
      return;
    }
    addToBag(slot.id, selectedSize, currentSwatch.label, currentSwatch.hex, true);
  };

  const scrollToCtl = () => {
    ctlSectionRef.current?.scrollIntoView?.({ behavior: 'smooth' });
  };

  const sizeRows = sizeUnit === 'in' ? SIZE_TABLE_IN : SIZE_TABLE_CM;
  const installment = formatPrice(slot.price / 4);

  return (
    <main style={{ paddingBottom: '72px' }}>
      {/* Desktop Sticky Top Mini-Bar on scroll */}
      {showStickyBar && (
        <div className="ms-pdp-sticky-bar" aria-label="Quick add bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <img
              src={activeColorImg}
              alt={`${slot.title} — ${currentSwatch.label}`}
              style={{
                width: '38px',
                height: '46px',
                objectFit: 'cover',
                objectPosition: activeColorPos,
                border: '1px solid var(--ms-stone-border)',
              }}
            />
            <div>
              <p className="ms-serif" style={{ fontSize: '18px', lineHeight: 1.1 }}>
                {slot.title}
              </p>
              <p style={{ fontSize: '12px', color: 'var(--ms-muted)' }}>{slot.priceDisplay}</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <span
              style={{
                width: '18px',
                height: '18px',
                borderRadius: '999px',
                background: currentSwatch.hex,
                border: '1px solid rgba(4,30,58,0.2)',
              }}
            />
            <span style={{ fontSize: '12px', color: 'var(--ms-muted)' }}>
              {selectedSize ? `Size: ${selectedSize}` : 'Select Size'}
            </span>
            <button type="button" className="ms-btn-primary" onClick={handleAddToBag}>
              ADD TO BAG
            </button>
          </div>
        </div>
      )}

      {/* Main Split: Gallery + Info */}
      <section className="ms-pdp-layout">
        {/* MOBILE Full-Bleed Horizontal Swipe Gallery */}
        <div className="ms-pdp-mobile-gallery" style={{ paddingTop: 'var(--promo-height-mobile)' }}>
          <div
            className="ms-hscroll"
            style={{ gap: 0 }}
            onScroll={(e) => {
              const el = e.currentTarget;
              if (el.clientWidth > 0) {
                const idx = Math.round(el.scrollLeft / el.clientWidth) + 1;
                setMobileSlide(Math.min(galleryFrames.length, Math.max(1, idx)));
              }
            }}
          >
            {galleryFrames.map((frame, i) => (
              <div
                key={`${frame.src}-${i}`}
                style={{
                  flex: '0 0 100%',
                  scrollSnapAlign: 'start',
                  aspectRatio: '4 / 5',
                  background: 'var(--ms-stone)',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={frame.src}
                  alt={`${slot.title} — ${frame.label}`}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: frame.position ?? 'center top',
                    transform: frame.scale && frame.scale > 1 ? `scale(${frame.scale})` : undefined,
                    transformOrigin: frame.position ?? 'center center',
                  }}
                />
              </div>
            ))}
          </div>

          {/* Slide Counter Pill bottom-left */}
          <span
            style={{
              position: 'absolute',
              left: '16px',
              bottom: '16px',
              padding: '6px 14px',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.92)',
              fontSize: '11px',
              fontFamily: 'var(--font-mono)',
              color: 'var(--ms-navy)',
            }}
          >
            {mobileSlide} | {galleryFrames.length}
          </span>

          {/* Hanger icon Complete the Look trigger bottom-right */}
          <button
            type="button"
            onClick={scrollToCtl}
            aria-label="Scroll to Complete the Look"
            style={{
              position: 'absolute',
              right: '16px',
              bottom: '16px',
              width: '44px',
              height: '44px',
              borderRadius: '999px',
              background: 'rgba(255, 255, 255, 0.92)',
              color: 'var(--ms-navy)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 10px rgba(4, 30, 58, 0.12)',
            }}
          >
            <Shirt size={17} strokeWidth={1.6} />
          </button>
        </div>

        {/* DESKTOP Vertical Editorial Image Stack */}
        <div className="ms-pdp-desktop-gallery">
          {galleryFrames.map((frame, index) => (
            <div
              key={`${frame.src}-${index}`}
              style={{
                position: 'relative',
                aspectRatio: '4 / 5',
                background: 'var(--ms-stone)',
                overflow: 'hidden',
              }}
            >
              <img
                src={frame.src}
                alt={`${slot.title} — ${frame.label}`}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: frame.position ?? 'center top',
                  transform: frame.scale && frame.scale > 1 ? `scale(${frame.scale})` : undefined,
                  transformOrigin: frame.position ?? 'center center',
                }}
              />

              {index === 0 && (
                <button
                  type="button"
                  onClick={scrollToCtl}
                  style={{
                    position: 'absolute',
                    left: '24px',
                    bottom: '24px',
                    padding: '10px 18px',
                    borderRadius: '999px',
                    background: 'rgba(255, 255, 255, 0.88)',
                    color: 'var(--ms-navy)',
                    fontSize: '10px',
                    fontFamily: 'var(--font-mono)',
                    letterSpacing: '0.16em',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <span>COMPLETE THE LOOK</span>
                  <ChevronDown size={13} />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* RIGHT Sticky Info Panel */}
        <div className="ms-pdp-info">
          <nav className="ms-breadcrumb" aria-label="Breadcrumb">
            <Link to={`/category/${slot.department}`}>{slot.departmentLabel.toUpperCase()}</Link>
            <span>/</span>
            <Link to={`/category/${slot.department}/${slot.subcategory}`}>
              {slot.subcategoryLabel.toUpperCase()}
            </Link>
          </nav>

          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
            <h1 className="ms-serif" style={{ fontSize: 'clamp(28px, 3.2vw, 36px)', lineHeight: 1.15 }}>
              {slot.title}
            </h1>
            <button
              type="button"
              className="ms-icon-btn"
              onClick={() => toggleWishlist(slot.id)}
              aria-label={wished ? 'Remove from wishlist' : 'Save to wishlist'}
              aria-pressed={wished}
            >
              <Heart size={20} strokeWidth={1.5} fill={wished ? '#041E3A' : 'none'} />
            </button>
          </div>

          <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginTop: '4px' }}>
            {slot.collection}
          </p>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px', marginTop: '14px' }}>
            <span
              style={{
                fontSize: '18px',
                fontWeight: 500,
                color: slot.originalPriceDisplay ? 'var(--ms-gold-text)' : 'var(--ms-navy)',
              }}
            >
              {slot.priceDisplay}
            </span>
            {slot.originalPriceDisplay && (
              <span style={{ fontSize: '14px', color: 'var(--ms-muted)', textDecoration: 'line-through' }}>
                {slot.originalPriceDisplay}
              </span>
            )}
          </div>

          <p style={{ fontSize: '13px', color: 'var(--ms-ink-soft)', lineHeight: 1.65, marginTop: '14px' }}>
            {slot.description}
          </p>

          {/* Color Swatches */}
          <div style={{ marginTop: '24px' }}>
            <p className="ms-label" style={{ marginBottom: '12px' }}>
              COLOR:{' '}
              <span style={{ fontWeight: 400, letterSpacing: 0, textTransform: 'none' }}>
                {currentSwatch.label}
              </span>
            </p>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {slot.swatches.map((sw, idx) => (
                <button
                  key={sw.id}
                  type="button"
                  className={`ms-swatch-btn ${activeSwatch === idx ? 'is-active' : ''}`}
                  style={{ width: '32px', height: '32px' }}
                  onClick={() => setActiveSwatch(idx)}
                  aria-label={`Color ${sw.label}`}
                  aria-pressed={activeSwatch === idx}
                >
                  <span className="ms-swatch-dot" style={{ backgroundColor: sw.hex }} />
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div ref={sizeGridRef} style={{ marginTop: '26px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '12px',
              }}
            >
              <span className="ms-label">SIZE: {selectedSize || 'Select'}</span>
              <button
                type="button"
                onClick={() => setActiveDrawer('size-chart')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '12px',
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px',
                }}
              >
                <Ruler size={14} strokeWidth={1.6} />
                <span>Size Chart</span>
              </button>
            </div>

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
              <p role="alert" style={{ fontSize: '12px', color: 'var(--ms-danger)', marginTop: '10px' }}>
                Please select a size to add this item to your bag.
              </p>
            )}
          </div>

          {/* Primary Sharp Navy ADD TO BAG CTA */}
          <div ref={ctaRef} style={{ marginTop: '24px' }}>
            <button type="button" className="ms-btn-primary ms-btn-full" onClick={handleAddToBag}>
              ADD TO BAG
            </button>
            <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginTop: '10px' }}>
              Pay in 4 interest-free payments of <strong>{installment}</strong>.{' '}
              <button
                type="button"
                onClick={() => setActiveDrawer('shipping')}
                style={{ textDecoration: 'underline' }}
              >
                Learn More
              </button>
            </p>
          </div>

          {/* Shipping & Find In-Store */}
          <div
            style={{
              marginTop: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              paddingBlock: '20px',
              borderTop: '1px solid var(--ms-border)',
            }}
          >
            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <Truck size={18} strokeWidth={1.5} style={{ marginTop: '2px', flexShrink: 0 }} />
              <div>
                <p className="ms-label" style={{ fontWeight: 600 }}>
                  FREE SHIPPING ON ALL ORDERS
                </p>
                <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginTop: '2px' }}>
                  Complimentary Standard Delivery · Signature Maison Solène Box Available
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveDrawer('store')}
              style={{
                display: 'flex',
                gap: '12px',
                alignItems: 'flex-start',
                textAlign: 'left',
              }}
            >
              <MapPin size={18} strokeWidth={1.5} style={{ marginTop: '2px', flexShrink: 0 }} />
              <div>
                <p className="ms-label" style={{ fontWeight: 600 }}>
                  FIND IN-STORE &rsaquo;
                </p>
                <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginTop: '2px' }}>
                  Available in New York, Paris, London, and Tokyo flagships
                </p>
              </div>
            </button>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <Award size={18} strokeWidth={1.5} color="#8A6A32" />
              <p style={{ fontSize: '12px', color: 'var(--ms-muted)' }}>
                {slot.materialCert ?? 'Responsible Natural Fibers'} · Signature MS Monogram Craft
              </p>
            </div>
          </div>

          {/* 4 Right-Arrow Drawer Triggers */}
          <div style={{ borderBottom: '1px solid var(--ms-border)' }}>
            <button
              type="button"
              className="ms-pdp-drawer-row"
              onClick={() => setActiveDrawer('details')}
            >
              <span>Product Details</span>
              <ChevronRight size={16} />
            </button>
            <button
              type="button"
              className="ms-pdp-drawer-row"
              onClick={() => setActiveDrawer('shipping')}
            >
              <span>Free Shipping And Returns</span>
              <ChevronRight size={16} />
            </button>
            <button
              type="button"
              className="ms-pdp-drawer-row"
              onClick={() => setActiveDrawer('certifications')}
            >
              <span>Material Certifications</span>
              <ChevronRight size={16} />
            </button>
            <button
              type="button"
              className="ms-pdp-drawer-row"
              onClick={() => setActiveDrawer('reviews')}
            >
              <span>Product Reviews ({slot.reviewCount})</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Complete the Look Pairing Section */}
      <section
        ref={ctlSectionRef}
        className="ms-container"
        style={{ paddingBlock: '56px 24px', borderTop: '1px solid var(--ms-border)', marginTop: '48px' }}
      >
        <div className="ms-carousel-head">
          <div>
            <span className="ms-eyebrow" style={{ color: 'var(--ms-gold-text)' }}>
              STYLED BY THE ATELIER
            </span>
            <h2 className="ms-serif" style={{ fontSize: '32px', marginTop: '4px' }}>
              Complete the Look
            </h2>
          </div>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
            <button
              type="button"
              className="ms-carousel-arrow"
              aria-label="Previous pairing"
              onClick={() =>
                setCtlIndex((i) => (i - 1 + completeLookPool.length) % completeLookPool.length)
              }
            >
              <ChevronLeft size={16} />
            </button>
            <span className="ms-eyebrow">
              {ctlIndex + 1} | {completeLookPool.length}
            </span>
            <button
              type="button"
              className="ms-carousel-arrow"
              aria-label="Next pairing"
              onClick={() => setCtlIndex((i) => (i + 1) % completeLookPool.length)}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '16px',
          }}
        >
          {[0, 1, 2]
            .filter((offset) => offset < completeLookPool.length)
            .map((offset) => completeLookPool[(ctlIndex + offset) % completeLookPool.length])
            .map((item) => (
              <div
                key={item.id}
                style={{
                  border: '1px solid var(--ms-border)',
                  padding: '16px',
                  display: 'flex',
                  gap: '16px',
                  alignItems: 'center',
                }}
              >
                <Link
                  to={`/product/${item.id}`}
                  style={{
                    width: '84px',
                    aspectRatio: '4 / 5',
                    background: 'var(--ms-stone)',
                    overflow: 'hidden',
                    flexShrink: 0,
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
                <div>
                  <Link
                    to={`/product/${item.id}`}
                    data-testid="ctl-card-title"
                    className="ms-serif"
                    style={{ fontSize: '18px', display: 'block', lineHeight: 1.2 }}
                  >
                    {item.title}
                  </Link>
                  <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginBlock: '6px 10px' }}>
                    {item.priceDisplay}
                  </p>
                  <button
                    type="button"
                    onClick={() => openQuickShop(item.id)}
                    className="ms-link-underline"
                  >
                    QUICK SHOP
                  </button>
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* You May Also Like 4-Column Carousel */}
      <section className="ms-container" style={{ paddingBlock: '40px 16px' }}>
        <h2 className="ms-serif" style={{ fontSize: '30px', marginBottom: '20px' }}>
          You May Also Like
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))',
            gap: '12px',
          }}
        >
          {relatedSlots.map((rel) => (
            <ProductSlotCard key={rel.id} slot={rel} />
          ))}
        </div>
      </section>

      {/* Mobile Sticky Bottom Add to Bag Bar */}
      {showStickyBar && (
        <div className="ms-pdp-mobile-sticky-cta">
          <div style={{ flex: 1 }}>
            <p className="ms-serif" style={{ fontSize: '16px', lineHeight: 1.1 }}>
              {slot.title}
            </p>
            <p style={{ fontSize: '11px', color: 'var(--ms-muted)' }}>
              {selectedSize ? `Size: ${selectedSize}` : 'Choose Size'} · {slot.priceDisplay}
            </p>
          </div>
          <button type="button" className="ms-btn-primary" onClick={handleAddToBag}>
            ADD TO BAG
          </button>
        </div>
      )}

      {/* DRAWER 1: Size Chart */}
      <SlideDrawer
        open={activeDrawer === 'size-chart'}
        onClose={() => setActiveDrawer(null)}
        title="Size Chart"
        side="right"
        size="half"
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '24px',
            flexWrap: 'wrap',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              border: '1px solid var(--ms-border-strong)',
              borderRadius: '999px',
              padding: '3px',
            }}
          >
            <button
              type="button"
              onClick={() => setSizeChartTab('body')}
              style={{
                padding: '6px 16px',
                borderRadius: '999px',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.12em',
                background: sizeChartTab === 'body' ? 'var(--ms-navy)' : 'transparent',
                color: sizeChartTab === 'body' ? '#FFFFFF' : 'var(--ms-navy)',
              }}
            >
              BODY
            </button>
            <button
              type="button"
              onClick={() => setSizeChartTab('product')}
              style={{
                padding: '6px 16px',
                borderRadius: '999px',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.12em',
                background: sizeChartTab === 'product' ? 'var(--ms-navy)' : 'transparent',
                color: sizeChartTab === 'product' ? '#FFFFFF' : 'var(--ms-navy)',
              }}
            >
              PRODUCT
            </button>
          </div>

          <div style={{ display: 'inline-flex', gap: '6px' }}>
            <button
              type="button"
              className={`ms-pill ms-pill-outline ${sizeUnit === 'in' ? 'is-active' : ''}`}
              style={{ minHeight: '32px', paddingInline: '12px', fontSize: '12px' }}
              onClick={() => setSizeUnit('in')}
            >
              in
            </button>
            <button
              type="button"
              className={`ms-pill ms-pill-outline ${sizeUnit === 'cm' ? 'is-active' : ''}`}
              style={{ minHeight: '32px', paddingInline: '12px', fontSize: '12px' }}
              onClick={() => setSizeUnit('cm')}
            >
              cm
            </button>
          </div>
        </div>

        <p className="ms-label" style={{ marginBottom: '12px' }}>
          {sizeChartTab === 'body'
            ? `Body Measurements (${sizeUnit})`
            : `Garment Measurements (${sizeUnit})`}
        </p>

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--ms-navy)', textAlign: 'left' }}>
              <th style={{ padding: '10px 8px' }}>Size</th>
              <th style={{ padding: '10px 8px' }}>Chest</th>
              <th style={{ padding: '10px 8px' }}>Waist</th>
              <th style={{ padding: '10px 8px' }}>Hip</th>
            </tr>
          </thead>
          <tbody>
            {sizeRows.map((row, idx) => (
              <tr key={row.size} style={{ background: idx % 2 === 1 ? 'var(--ms-surface)' : 'transparent' }}>
                <td style={{ padding: '10px 8px', fontWeight: 600 }}>{row.size}</td>
                <td style={{ padding: '10px 8px' }}>{row.chest}</td>
                <td style={{ padding: '10px 8px' }}>{row.waist}</td>
                <td style={{ padding: '10px 8px' }}>{row.hip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </SlideDrawer>

      {/* DRAWER 2: Product Details */}
      <SlideDrawer
        open={activeDrawer === 'details'}
        onClose={() => setActiveDrawer(null)}
        title="Product Details"
        side="right"
        size="half"
      >
        <p className="ms-label" style={{ fontWeight: 600, marginBottom: '16px' }}>
          DETAILS &amp; CRAFTSMANSHIP
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '16px',
            fontSize: '13px',
            lineHeight: 1.7,
          }}
        >
          <ul style={{ listStyle: 'disc', paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {slot.details.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <ul style={{ listStyle: 'disc', paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li>Care: {slot.care}</li>
            <li>Origin: {slot.origin}</li>
            <li>Style Number: {slot.sku}</li>
          </ul>
        </div>
      </SlideDrawer>

      {/* DRAWER 3: Free Shipping & Returns */}
      <SlideDrawer
        open={activeDrawer === 'shipping'}
        onClose={() => setActiveDrawer(null)}
        title="Free Shipping And Returns"
        side="right"
        size="half"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '14px', lineHeight: 1.7 }}>
          <p>
            Enjoy complimentary standard shipping on every Maison Solène order. Express Two-Day and
            Next-Day courier services are available at checkout.
          </p>
          <p>
            Returns and exchanges are complimentary within 30 days of delivery for unworn pieces in
            original condition with tags attached.
          </p>
        </div>
      </SlideDrawer>

      {/* DRAWER 4: Material Certifications */}
      <SlideDrawer
        open={activeDrawer === 'certifications'}
        onClose={() => setActiveDrawer(null)}
        title="Material Certifications"
        side="right"
        size="half"
      >
        <p style={{ fontSize: '14px', lineHeight: 1.7 }}>
          This Maison Solène piece is certified under <strong>{slot.materialCert}</strong> standards,
          ensuring traceable natural fibers, responsible mill partnerships, and enduring garment
          longevity.
        </p>
      </SlideDrawer>

      {/* DRAWER 5: Reviews */}
      <SlideDrawer
        open={activeDrawer === 'reviews'}
        onClose={() => setActiveDrawer(null)}
        title={`Product Reviews (${slot.reviewCount})`}
        side="right"
        size="half"
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid var(--ms-border)' }}>
          <span className="ms-serif" style={{ fontSize: '34px' }}>
            {slot.rating.toFixed(1)}
          </span>
          <div>
            <div style={{ display: 'flex', gap: '2px', color: 'var(--ms-gold)' }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} size={14} fill="#9C7A3C" color="#9C7A3C" />
              ))}
            </div>
            <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginTop: '2px' }}>
              Based on {slot.reviewCount} verified Maison Solène reviews
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {slot.reviews.map((rev) => (
            <article key={rev.title} style={{ paddingBottom: '18px', borderBottom: '1px solid var(--ms-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} size={12} fill="#9C7A3C" color="#9C7A3C" />
                  ))}
                </div>
                <span style={{ fontSize: '11px', color: 'var(--ms-muted)' }}>{rev.date}</span>
              </div>
              <h3 className="ms-serif" style={{ fontSize: '19px', marginBottom: '4px' }}>
                {rev.title}
              </h3>
              <p style={{ fontSize: '13px', color: 'var(--ms-ink-soft)', lineHeight: 1.6 }}>
                {rev.body}
              </p>
              <p style={{ fontSize: '11px', color: 'var(--ms-muted)', marginTop: '6px' }}>
                — {rev.author}
              </p>
            </article>
          ))}
        </div>
      </SlideDrawer>

      {/* DRAWER 6: Find In-Store */}
      <SlideDrawer
        open={activeDrawer === 'store'}
        onClose={() => setActiveDrawer(null)}
        title="Find In-Store"
        side="right"
        size="half"
      >
        <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '20px' }}>
          Select a Maison Solène flagship boutique to reserve {slot.title} or arrange a private salon
          appointment.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {BOUTIQUE_LOCATIONS.map((b) => (
            <div key={b.id} style={{ border: '1px solid var(--ms-border)', padding: '16px' }}>
              <p className="ms-serif" style={{ fontSize: '20px' }}>
                {b.name}
              </p>
              <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginTop: '4px' }}>
                {b.address}
              </p>
              <p style={{ fontSize: '12px', marginTop: '6px', color: 'var(--ms-success)', fontWeight: 500 }}>
                In Stock · Ready for Same-Day Pickup
              </p>
            </div>
          ))}
        </div>
      </SlideDrawer>
    </main>
  );
};
