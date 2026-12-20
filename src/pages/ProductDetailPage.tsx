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
import { getCompleteTheLook, getStylistNote } from '../data/outfitStylist';
import { BOUTIQUE_LOCATIONS } from '../data/brandAssets';
import { useStore } from '../context/StoreContext';
import { apiTrackEvent } from '../services/api';
import {
  UI_TEXT,
  translateCare,
  translateCert,
  translateColor,
  translateDepartment,
  translateOrigin,
  translateProductDescription,
  translateProductDetails,
  translateProductTitle,
  translateSubcategory,
} from '../i18n/translations';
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
  const {
    addToBag,
    isWishlisted,
    toggleWishlist,
    openQuickShop,
    language,
    catalogProducts,
    getEffectiveSlotById,
    getProductStock,
    recordRecentlyViewed,
    reviews,
    submitReview,
  } = useStore();
  const slot = getEffectiveSlotById(slotId) ?? getSlotById(slotId);
  const t = UI_TEXT[language];

  const [activeSwatch, setActiveSwatch] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [sizeError, setSizeError] = useState(false);
  const [activeDrawer, setActiveDrawer] = useState<PdpDrawer>(null);
  const [sizeChartTab, setSizeChartTab] = useState<'body' | 'product'>('body');
  const [sizeUnit, setSizeUnit] = useState<'in' | 'cm'>('in');
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [ctlIndex, setCtlIndex] = useState(0);
  const [revAuthor, setRevAuthor] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');
  const [revSubmittedMsg, setRevSubmittedMsg] = useState('');

  const ctaRef = useRef<HTMLDivElement>(null);
  const ctlSectionRef = useRef<HTMLElement>(null);
  const sizeGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveSwatch(0);
    setSelectedSize(slot?.sizes.length === 1 ? slot.sizes[0] : '');
    setSizeError(false);
    setActiveDrawer(null);
    setCtlIndex(0);
  }, [slotId, slot]);

  useEffect(() => {
    if (!slot?.id) return;
    recordRecentlyViewed(slot.id);
    void apiTrackEvent('view_item', slot.id, { department: slot.department });
  }, [slot?.id, slot?.department, recordRecentlyViewed]);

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
  const currentStock = getProductStock(slot.id);
  const isOutOfStock = currentStock <= 0;
  const currentSwatch = slot.swatches[activeSwatch] ?? slot.swatches[0];
  const activeColorImg = currentSwatch?.image ?? slot.image;
  const activeColorPos = currentSwatch?.imagePosition ?? slot.imagePosition ?? 'center 18%';
  const deptSlots = getSlotsByDepartment(slot.department);
  const completeLookPool = getCompleteTheLook(slot, catalogProducts);
  const ctlIds = new Set(completeLookPool.map((p) => p.slot.id));
  const relatedSlots = deptSlots.filter((s) => s.id !== slot.id && !ctlIds.has(s.id)).slice(0, 4);
  const stylistNote = getStylistNote(slot, language);
  const mainFrame = {
    src: activeColorImg,
    label: `${currentSwatch.label} — Full View`,
    position: activeColorPos,
  };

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
  const installment = formatPrice(slot.price / 4, language);
  const priceText = formatPrice(slot.price, language);
  const origPriceText = slot.originalPrice ? formatPrice(slot.originalPrice, language) : undefined;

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
              <p style={{ fontSize: '12px', color: 'var(--ms-muted)' }}>{priceText}</p>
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
        {/* MOBILE Single Full-View Product Image */}
        <div className="ms-pdp-mobile-gallery" style={{ paddingTop: 'var(--promo-height-mobile)' }}>
          <div
            style={{
              width: '100%',
              aspectRatio: '4 / 5',
              background: '#F0EFEA',
              overflow: 'hidden',
            }}
          >
            <img
              src={mainFrame.src}
              alt={`${slot.title} — ${mainFrame.label}`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'center center',
              }}
            />
          </div>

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

        {/* DESKTOP Single Full-View Product Image */}
        <div className="ms-pdp-desktop-gallery">
          <div className="ms-pdp-single-stage">
            <img
              src={mainFrame.src}
              alt={`${slot.title} — ${mainFrame.label}`}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'center center',
              }}
            />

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
              <span>{t.completeTheLook}</span>
              <ChevronDown size={13} />
            </button>
          </div>
        </div>

        {/* RIGHT Sticky Info Panel */}
        <div className="ms-pdp-info">
          <nav className="ms-breadcrumb" aria-label="Breadcrumb">
            <Link to={`/category/${slot.department}`}>
              {translateDepartment(slot.department, slot.departmentLabel, language).toUpperCase()}
            </Link>
            <span>/</span>
            <Link to={`/category/${slot.department}/${slot.subcategory}`}>
              {translateSubcategory(slot.subcategory, slot.subcategoryLabel, language).toUpperCase()}
            </Link>
          </nav>

          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
            <h1 className="ms-serif" style={{ fontSize: 'clamp(28px, 3.2vw, 36px)', lineHeight: 1.15 }}>
              {translateProductTitle(slot.title, language)}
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
              {priceText}
            </span>
            {origPriceText && (
              <span style={{ fontSize: '14px', color: 'var(--ms-muted)', textDecoration: 'line-through' }}>
                {origPriceText}
              </span>
            )}
          </div>

          <p style={{ fontSize: '13px', color: 'var(--ms-ink-soft)', lineHeight: 1.65, marginTop: '14px' }}>
            {translateProductDescription(slot, language)}
          </p>

          {/* Color Swatches */}
          <div style={{ marginTop: '24px' }}>
            <p className="ms-label" style={{ marginBottom: '12px' }}>
              {t.color}:{' '}
              <span style={{ fontWeight: 400, letterSpacing: 0, textTransform: 'none' }}>
                {translateColor(currentSwatch.label, language)}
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
                  title={translateColor(sw.label, language)}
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
              <span className="ms-label">{t.size}: {selectedSize || t.selectSize}</span>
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
                <span>{t.sizeChart}</span>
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
                {t.pleaseSelectSize}
              </p>
            )}
          </div>

          {/* Live Inventory Status + Primary Sharp Navy ADD TO BAG CTA */}
          <div ref={ctaRef} style={{ marginTop: '24px' }}>
            <div style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              {isOutOfStock ? (
                <span
                  role="status"
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    padding: '4px 10px',
                    background: '#FEF2F2',
                    color: '#991B1B',
                    border: '1px solid #FECACA',
                  }}
                >
                  {language === 'vi' ? 'Hết hàng tạm thời' : 'Out of Stock'}
                </span>
              ) : currentStock <= 8 ? (
                <span
                  role="status"
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    padding: '4px 10px',
                    background: '#FEF3C7',
                    color: '#92400E',
                    border: '1px solid #FDE68A',
                  }}
                >
                  {language === 'vi'
                    ? `Chỉ còn ${currentStock} sản phẩm trong kho`
                    : `Only ${currentStock} left in stock`}
                </span>
              ) : (
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 500,
                    color: '#14532D',
                  }}
                >
                  {language === 'vi'
                    ? `Còn hàng · ${currentStock} sản phẩm sẵn kho`
                    : `In Stock · ${currentStock} available`}
                </span>
              )}
            </div>
            <button
              type="button"
              className="ms-btn-primary ms-btn-full"
              disabled={isOutOfStock}
              style={isOutOfStock ? { opacity: 0.55, cursor: 'not-allowed' } : undefined}
              onClick={() => {
                if (!isOutOfStock) handleAddToBag();
              }}
            >
              {isOutOfStock ? (language === 'vi' ? 'HẾT HÀNG' : 'OUT OF STOCK') : t.addToBag}
            </button>
            <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginTop: '10px' }}>
              {t.installmentPrefix} <strong>{installment}</strong>.{' '}
              <button
                type="button"
                onClick={() => setActiveDrawer('shipping')}
                style={{ textDecoration: 'underline' }}
              >
                {language === 'vi' ? 'Tìm hiểu thêm' : 'Learn More'}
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
                  {language === 'vi' ? 'MIỄN PHÍ GIAO HÀNG MỌI ĐƠN HÀNG' : 'FREE SHIPPING ON ALL ORDERS'}
                </p>
                <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginTop: '2px' }}>
                  {t.freeShippingNote}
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
                  {t.findInStore.toUpperCase()} &rsaquo;
                </p>
                <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginTop: '2px' }}>
                  {language === 'vi'
                    ? 'Có sẵn tại cửa hàng flagship New York, Paris, London và Tokyo'
                    : 'Available in New York, Paris, London, and Tokyo flagships'}
                </p>
              </div>
            </button>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <Award size={18} strokeWidth={1.5} color="#8A6A32" />
              <p style={{ fontSize: '12px', color: 'var(--ms-muted)' }}>
                {slot.materialCert ? translateCert(slot.materialCert, language) : (language === 'vi' ? 'Chất Liệu Tự Nhiên Bền Vững' : 'Responsible Natural Fibers')} · {translateOrigin(slot.origin, language)} · {translateCare(slot.care, language)}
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
              <span>{t.productDetails}</span>
              <ChevronRight size={16} />
            </button>
            <button
              type="button"
              className="ms-pdp-drawer-row"
              onClick={() => setActiveDrawer('shipping')}
            >
              <span>{language === 'vi' ? 'Miễn Phí Giao Hàng & Đổi Trả' : 'Free Shipping And Returns'}</span>
              <ChevronRight size={16} />
            </button>
            <button
              type="button"
              className="ms-pdp-drawer-row"
              onClick={() => setActiveDrawer('certifications')}
            >
              <span>{t.certifications}</span>
              <ChevronRight size={16} />
            </button>
            <button
              type="button"
              className="ms-pdp-drawer-row"
              onClick={() => setActiveDrawer('reviews')}
            >
              <span>
                {language === 'vi' ? `Đánh Giá Sản Phẩm (${slot.reviewCount})` : `Product Reviews (${slot.reviewCount})`}
              </span>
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
              {language === 'vi' ? 'GỢI Ý PHỐI ĐỒ TỪ NHÀ MỐT' : 'STYLED BY THE ATELIER'}
            </span>
            <h2 className="ms-serif" style={{ fontSize: '32px', marginTop: '4px' }}>
              {language === 'vi' ? 'Phối Đồ Hoàn Hảo' : 'Complete the Look'}
            </h2>
            <p style={{ fontSize: '13.5px', color: 'var(--ms-muted)', marginTop: '6px', maxWidth: '680px', lineHeight: 1.55 }}>
              {stylistNote}
            </p>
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
            .map((pairing) => {
              const item = pairing.slot;
              return (
                <div
                  key={item.id}
                  style={{
                    border: '1px solid var(--ms-border)',
                    padding: '16px',
                    display: 'flex',
                    gap: '16px',
                    alignItems: 'center',
                    background: '#FFFFFF',
                  }}
                >
                  <Link
                    to={`/product/${item.id}`}
                    style={{
                      width: '86px',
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
                  <div style={{ minWidth: 0 }}>
                    <span
                      className="ms-eyebrow"
                      style={{ color: 'var(--ms-gold-text)', display: 'block', marginBottom: '4px', fontSize: '10px' }}
                    >
                      {language === 'vi' ? pairing.roleLabelVi : pairing.roleLabelEn}
                    </span>
                    <Link
                      to={`/product/${item.id}`}
                      data-testid="ctl-card-title"
                      className="ms-serif"
                      style={{ fontSize: '18px', display: 'block', lineHeight: 1.25 }}
                    >
                      {translateProductTitle(item.title, language)}
                    </Link>
                    <p style={{ fontSize: '13px', color: 'var(--ms-navy)', fontWeight: 500, marginBlock: '6px 10px' }}>
                      {formatPrice(item.price, language)}
                    </p>
                    <button
                      type="button"
                      onClick={() => openQuickShop(item.id)}
                      className="ms-link-underline"
                    >
                      {t.quickShop}
                    </button>
                  </div>
                </div>
              );
            })}
        </div>
      </section>

      {/* You May Also Like 4-Column Carousel */}
      <section className="ms-container" style={{ paddingBlock: '40px 16px' }}>
        <h2 className="ms-serif" style={{ fontSize: '30px', marginBottom: '20px' }}>
          {t.youMayAlsoLike}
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
              {translateProductTitle(slot.title, language)}
            </p>
            <p style={{ fontSize: '11px', color: 'var(--ms-muted)' }}>
              {selectedSize
                ? `${language === 'vi' ? 'Cỡ' : 'Size'}: ${selectedSize}`
                : language === 'vi'
                  ? 'Chọn kích cỡ'
                  : 'Choose Size'}{' '}
              · {priceText}
            </p>
          </div>
          <button
            type="button"
            className="ms-btn-primary"
            disabled={isOutOfStock}
            style={isOutOfStock ? { opacity: 0.55, cursor: 'not-allowed' } : undefined}
            onClick={() => {
              if (!isOutOfStock) handleAddToBag();
            }}
          >
            {isOutOfStock ? (language === 'vi' ? 'HẾT HÀNG' : 'OUT OF STOCK') : t.addToBag}
          </button>
        </div>
      )}

      {/* DRAWER 1: Size Chart */}
      <SlideDrawer
        open={activeDrawer === 'size-chart'}
        onClose={() => setActiveDrawer(null)}
        title={t.sizeChart}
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
              {language === 'vi' ? 'SỐ ĐO CƠ THỂ' : 'BODY'}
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
              {language === 'vi' ? 'SỐ ĐO SẢN PHẨM' : 'PRODUCT'}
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
            ? language === 'vi'
              ? `Số Đo Cơ Thể (${sizeUnit})`
              : `Body Measurements (${sizeUnit})`
            : language === 'vi'
              ? `Số Đo Trang Phục (${sizeUnit})`
              : `Garment Measurements (${sizeUnit})`}
        </p>

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--ms-navy)', textAlign: 'left' }}>
              <th style={{ padding: '10px 8px' }}>{language === 'vi' ? 'Cỡ' : 'Size'}</th>
              <th style={{ padding: '10px 8px' }}>{language === 'vi' ? 'Ngực' : 'Chest'}</th>
              <th style={{ padding: '10px 8px' }}>{language === 'vi' ? 'Eo' : 'Waist'}</th>
              <th style={{ padding: '10px 8px' }}>{language === 'vi' ? 'Hông' : 'Hip'}</th>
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
        title={t.productDetails}
        side="right"
        size="half"
      >
        <p className="ms-label" style={{ fontWeight: 600, marginBottom: '16px' }}>
          {language === 'vi' ? 'CHI TIẾT & NGHỆ THUẬT CHẾ TÁC' : 'DETAILS & CRAFTSMANSHIP'}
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
            {translateProductDetails(slot, language).map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <ul style={{ listStyle: 'disc', paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li>
              {language === 'vi' ? 'Bảo quản: ' : 'Care: '}
              {translateCare(slot.care, language)}
            </li>
            <li>
              {language === 'vi' ? 'Xuất xứ: ' : 'Origin: '}
              {translateOrigin(slot.origin, language)}
            </li>
            <li>
              {language === 'vi' ? 'Mã sản phẩm: ' : 'Style Number: '}
              {slot.sku}
            </li>
          </ul>
        </div>
      </SlideDrawer>

      {/* DRAWER 3: Free Shipping & Returns */}
      <SlideDrawer
        open={activeDrawer === 'shipping'}
        onClose={() => setActiveDrawer(null)}
        title={language === 'vi' ? 'Miễn Phí Giao Hàng & Đổi Trả' : 'Free Shipping And Returns'}
        side="right"
        size="half"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '14px', lineHeight: 1.7 }}>
          <p>
            {language === 'vi'
              ? 'Tận hưởng dịch vụ giao hàng tiêu chuẩn miễn phí cho mọi đơn hàng Maison Solène. Tùy chọn giao nhanh 2 ngày và hỏa tốc ngày hôm sau luôn sẵn sàng khi thanh toán.'
              : 'Enjoy complimentary standard shipping on every Maison Solène order. Express Two-Day and Next-Day courier services are available at checkout.'}
          </p>
          <p>
            {language === 'vi'
              ? 'Miễn phí đổi và trả hàng trong vòng 30 ngày kể từ ngày nhận hàng đối với sản phẩm chưa qua sử dụng, còn nguyên tem mác.'
              : 'Returns and exchanges are complimentary within 30 days of delivery for unworn pieces in original condition with tags attached.'}
          </p>
        </div>
      </SlideDrawer>

      {/* DRAWER 4: Material Certifications */}
      <SlideDrawer
        open={activeDrawer === 'certifications'}
        onClose={() => setActiveDrawer(null)}
        title={t.certifications}
        side="right"
        size="half"
      >
        <p style={{ fontSize: '14px', lineHeight: 1.7 }}>
          {language === 'vi' ? (
            <>
              Thiết kế Maison Solène này đạt chứng nhận{' '}
              <strong>{slot.materialCert ? translateCert(slot.materialCert, 'vi') : 'Chất Liệu Tự Nhiên Bền Vững'}</strong>,
              bảo chứng cho nguồn sợi tự nhiên minh bạch, đối tác dệt may chuẩn mực và độ bền vượt thời gian.
            </>
          ) : (
            <>
              This Maison Solène piece is certified under <strong>{slot.materialCert}</strong> standards,
              ensuring traceable natural fibers, responsible mill partnerships, and enduring garment
              longevity.
            </>
          )}
        </p>
      </SlideDrawer>

      {/* DRAWER 5: Reviews */}
      <SlideDrawer
        open={activeDrawer === 'reviews'}
        onClose={() => setActiveDrawer(null)}
        title={
          language === 'vi'
            ? `Đánh Giá Sản Phẩm (${slot.reviewCount + reviews.filter((r) => r.slotId === slot.id && r.status === 'approved').length})`
            : `Product Reviews (${slot.reviewCount + reviews.filter((r) => r.slotId === slot.id && r.status === 'approved').length})`
        }
        side="right"
        size="half"
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid var(--ms-border)' }}>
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
              {language === 'vi'
                ? `Dựa trên ${slot.reviewCount + reviews.filter((r) => r.slotId === slot.id && r.status === 'approved').length} đánh giá đã xác thực tại Maison Solène`
                : `Based on ${slot.reviewCount + reviews.filter((r) => r.slotId === slot.id && r.status === 'approved').length} verified Maison Solène reviews`}
            </p>
          </div>
        </div>

        {/* Customer Write Review Form -> saved to SQLite for Admin Moderation */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!revComment.trim()) return;
            submitReview({
              slotId: slot.id,
              productTitle: slot.title,
              author: revAuthor.trim() || (language === 'vi' ? 'Khách Hàng Maison Solène' : 'Maison Solène Client'),
              rating: revRating,
              comment: revComment.trim(),
            });
            setRevAuthor('');
            setRevComment('');
            setRevRating(5);
            setRevSubmittedMsg(
              language === 'vi'
                ? 'Cảm ơn bạn! Đánh giá đã được gửi vào hệ thống SQLite để Admin kiểm duyệt.'
                : 'Thank you! Your review has been submitted to SQLite for Admin moderation.'
            );
          }}
          style={{
            background: 'var(--ms-surface)',
            border: '1px solid var(--ms-border)',
            padding: '16px',
            marginBottom: '22px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <p className="ms-label" style={{ fontWeight: 600 }}>
            {language === 'vi' ? 'VIẾT ĐÁNH GIÁ CỦA BẠN' : 'WRITE A REVIEW'}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                aria-label={`${star} stars`}
                onClick={() => setRevRating(star)}
                style={{ padding: '2px', background: 'transparent' }}
              >
                <Star
                  size={18}
                  fill={star <= revRating ? '#9C7A3C' : 'none'}
                  color="#9C7A3C"
                />
              </button>
            ))}
            <span style={{ fontSize: '12px', color: 'var(--ms-muted)', marginLeft: '4px' }}>
              {revRating}/5
            </span>
          </div>
          <input
            type="text"
            value={revAuthor}
            onChange={(e) => setRevAuthor(e.target.value)}
            placeholder={language === 'vi' ? 'Họ và tên của bạn' : 'Your name'}
            className="ms-input"
            style={{ background: '#FFFFFF' }}
          />
          <textarea
            rows={3}
            value={revComment}
            onChange={(e) => setRevComment(e.target.value)}
            placeholder={language === 'vi' ? 'Chia sẻ cảm nhận về chất liệu, phom dáng...' : 'Share your thoughts on fabric, fit, and craftsmanship...'}
            className="ms-input"
            style={{ background: '#FFFFFF', paddingTop: '10px', resize: 'vertical' }}
            required
          />
          <button type="submit" className="ms-btn-primary" style={{ alignSelf: 'flex-start', paddingInline: '20px' }}>
            {language === 'vi' ? 'GỬI ĐÁNH GIÁ' : 'SUBMIT REVIEW'}
          </button>
          {revSubmittedMsg && (
            <p style={{ fontSize: '12px', color: 'var(--ms-success)', fontWeight: 500 }}>{revSubmittedMsg}</p>
          )}
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {reviews
            .filter((r) => r.slotId === slot.id && r.status === 'approved')
            .map((rev) => (
              <article key={rev.id} style={{ paddingBottom: '18px', borderBottom: '1px solid var(--ms-border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <div style={{ display: 'flex', gap: '2px' }}>
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} size={12} fill="#9C7A3C" color="#9C7A3C" />
                    ))}
                  </div>
                  <span style={{ fontSize: '11px', color: 'var(--ms-muted)' }}>{rev.date}</span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--ms-ink-soft)', lineHeight: 1.6 }}>
                  {rev.comment}
                </p>
                <p style={{ fontSize: '11px', color: 'var(--ms-muted)', marginTop: '6px' }}>
                  — {rev.author} ({language === 'vi' ? 'Đã duyệt' : 'Verified'})
                </p>
              </article>
            ))}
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
        title={t.findInStore}
        side="right"
        size="half"
      >
        <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '20px' }}>
          {language === 'vi'
            ? `Chọn một cửa hàng flagship Maison Solène để giữ trước ${translateProductTitle(slot.title, 'vi')} hoặc đặt lịch thử đồ riêng tư.`
            : `Select a Maison Solène flagship boutique to reserve ${slot.title} or arrange a private salon appointment.`}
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
                {language === 'vi'
                  ? 'Còn hàng · Sẵn sàng nhận trong ngày'
                  : 'In Stock · Ready for Same-Day Pickup'}
              </p>
            </div>
          ))}
        </div>
      </SlideDrawer>
    </main>
  );
};
