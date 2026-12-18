import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Check, ChevronDown, ChevronUp, Lock } from 'lucide-react';
import { formatPrice } from '../data/slots';
import { useStore } from '../context/StoreContext';
import { UI_TEXT, translateColor, translateProductTitle } from '../i18n/translations';
import { BrandLogo } from '../components/BrandLogo';

const DELIVERY_OPTIONS = [
  {
    id: 'standard',
    label: 'Standard Shipping (3–5 Business Days)',
    labelVi: 'Giao Hàng Tiêu Chuẩn (3–5 Ngày Làm Việc)',
    cost: 0,
    display: 'Complimentary',
    displayVi: 'Miễn phí',
  },
  {
    id: 'two-day',
    label: 'Two-Day Express Courier',
    labelVi: 'Chuyển Phát Nhanh 2 Ngày',
    cost: 20,
    display: '$20.00',
    displayVi: '$20.00',
  },
  {
    id: 'next-day',
    label: 'Next-Day Air Delivery',
    labelVi: 'Giao Hỏa Tốc Ngày Hôm Sau',
    cost: 35,
    display: '$35.00',
    displayVi: '$35.00',
  },
] as const;

export const CheckoutPage: React.FC = () => {
  const { bag, bagCount, bagSubtotal, clearBag, language } = useStore();
  const t = UI_TEXT[language];
  const location = useLocation();
  const navigate = useNavigate();

  const isConfirmation = location.pathname.endsWith('/confirmation');
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [delivery, setDelivery] = useState<'standard' | 'two-day' | 'next-day'>('standard');
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postal, setPostal] = useState('');

  const deliveryCost = DELIVERY_OPTIONS.find((d) => d.id === delivery)?.cost ?? 0;
  const orderTotal = bagSubtotal + deliveryCost;

  if (isConfirmation) {
    return (
      <main className="ms-page-offset">
        <div className="ms-container" style={{ maxWidth: '680px', paddingBlock: '56px 88px', textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}>
            <BrandLogo variant="lockup" size="md" />
          </div>
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '999px',
              background: 'var(--ms-navy)',
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '16px',
            }}
          >
            <Check size={20} />
          </div>
          <h1 className="ms-serif" style={{ fontSize: '38px', marginBottom: '10px' }}>
            {t.orderConfirmed}
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--ms-muted)', lineHeight: 1.7, marginBottom: '28px' }}>
            {language === 'vi' ? (
              <>
                Mã đơn hàng <strong>#MS-2026-0001</strong>. Cảm ơn bạn đã đặt hàng tại Maison Solène —
                các thiết kế của bạn đang được chuẩn bị trong hộp quà xanh navy độc quyền.
              </>
            ) : (
              <>
                Reference <strong>#MS-2026-0001</strong>. Thank you for your Maison Solène order—your
                pieces are being prepared in our signature deep navy gift packaging.
              </>
            )}
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="ms-btn-primary">
              {t.continueShopping}
            </Link>
            <Link to="/account" className="ms-btn-outline">
              {language === 'vi' ? 'XEM TÀI KHOẢN CỦA TÔI' : 'VIEW MY ACCOUNT'}
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    clearBag();
    navigate('/checkout/confirmation');
  };

  return (
    <main className="ms-page-offset">
      <div className="ms-container" style={{ paddingBlock: '28px 72px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            paddingBottom: '20px',
            borderBottom: '1px solid var(--ms-border)',
            marginBottom: '28px',
          }}
        >
          <h1 className="ms-serif" style={{ fontSize: 'clamp(28px, 4vw, 38px)' }}>
            {t.checkoutTitle}
          </h1>
          <Link to="/cart" style={{ fontSize: '12px', textDecoration: 'underline' }}>
            {t.returnToBag}
          </Link>
        </div>

        {/* Mobile Collapsible Order Summary Accordion */}
        <div
          style={{
            background: 'var(--ms-surface)',
            border: '1px solid var(--ms-border)',
            marginBottom: '24px',
          }}
          className="ms-mobile-only-summary"
        >
          <button
            type="button"
            onClick={() => setSummaryOpen((s) => !s)}
            style={{
              width: '100%',
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.12em',
            }}
          >
            <span>
              {t.orderSummary} ({bagCount} {language === 'vi' ? 'SẢN PHẨM' : 'ITEMS'})
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span>{formatPrice(orderTotal)}</span>
              {summaryOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </span>
          </button>

          {summaryOpen && (
            <div style={{ padding: '0 20px 18px', borderTop: '1px solid var(--ms-border)' }}>
              {bag.length === 0 ? (
                <p style={{ fontSize: '13px', color: 'var(--ms-muted)', paddingTop: '12px' }}>
                  {language === 'vi'
                    ? 'Giỏ hàng của bạn hiện đang trống.'
                    : 'Your shopping bag is currently empty.'}
                </p>
              ) : (
                bag.map((item) => (
                  <div
                    key={item.key}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      paddingTop: '12px',
                      fontSize: '13px',
                    }}
                  >
                    <span>
                      {translateProductTitle(item.title, language)} ({item.size}) × {item.quantity}
                    </span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        <form onSubmit={handlePlaceOrder} className="ms-cart-grid">
          {/* LEFT: 4 Checkout Form Sections */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <section>
              <h2 className="ms-label" style={{ fontWeight: 600, marginBottom: '14px' }}>
                {t.contactInfo}
              </h2>
              <label htmlFor="chk-email" style={{ display: 'block', fontSize: '12px', marginBottom: '6px' }}>
                {language === 'vi' ? 'Địa Chỉ Email' : 'Email Address'}
              </label>
              <input
                id="chk-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="ms-input"
              />
            </section>

            <section>
              <h2 className="ms-label" style={{ fontWeight: 600, marginBottom: '14px' }}>
                {t.shippingAddr}
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                <div>
                  <label htmlFor="chk-first" style={{ display: 'block', fontSize: '12px', marginBottom: '6px' }}>
                    {language === 'vi' ? 'Tên' : 'First Name'}
                  </label>
                  <input
                    id="chk-first"
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="ms-input"
                  />
                </div>
                <div>
                  <label htmlFor="chk-last" style={{ display: 'block', fontSize: '12px', marginBottom: '6px' }}>
                    {language === 'vi' ? 'Họ' : 'Last Name'}
                  </label>
                  <input
                    id="chk-last"
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="ms-input"
                  />
                </div>
              </div>

              <div style={{ marginTop: '12px' }}>
                <label htmlFor="chk-addr" style={{ display: 'block', fontSize: '12px', marginBottom: '6px' }}>
                  {language === 'vi' ? 'Địa Chỉ Nhận Hàng' : 'Street Address'}
                </label>
                <input
                  id="chk-addr"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={language === 'vi' ? 'Số nhà, tên đường, phường/xã' : '867 Madison Avenue'}
                  className="ms-input"
                />
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                  gap: '12px',
                  marginTop: '12px',
                }}
              >
                <div>
                  <label htmlFor="chk-city" style={{ display: 'block', fontSize: '12px', marginBottom: '6px' }}>
                    {language === 'vi' ? 'Tỉnh / Thành Phố' : 'City'}
                  </label>
                  <input
                    id="chk-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={language === 'vi' ? 'TP. Hồ Chí Minh / Hà Nội' : 'New York'}
                    className="ms-input"
                  />
                </div>
                <div>
                  <label htmlFor="chk-zip" style={{ display: 'block', fontSize: '12px', marginBottom: '6px' }}>
                    {language === 'vi' ? 'Mã Bưu Chính' : 'Postal Code'}
                  </label>
                  <input
                    id="chk-zip"
                    type="text"
                    value={postal}
                    onChange={(e) => setPostal(e.target.value)}
                    placeholder={language === 'vi' ? '700000' : '10021'}
                    className="ms-input"
                  />
                </div>
              </div>
            </section>

            <section>
              <h2 className="ms-label" style={{ fontWeight: 600, marginBottom: '14px' }}>
                {t.deliveryMethod}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {DELIVERY_OPTIONS.map((opt) => (
                  <label
                    key={opt.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '14px 16px',
                      border: `1px solid ${delivery === opt.id ? 'var(--ms-navy)' : 'var(--ms-border)'}`,
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                      <input
                        type="radio"
                        name="delivery"
                        checked={delivery === opt.id}
                        onChange={() => setDelivery(opt.id)}
                      />
                      <span>{language === 'vi' ? opt.labelVi : opt.label}</span>
                    </span>
                    <span style={{ fontSize: '12px', fontWeight: 500 }}>
                      {language === 'vi' ? opt.displayVi : opt.display}
                    </span>
                  </label>
                ))}
              </div>
            </section>

            <section>
              <h2 className="ms-label" style={{ fontWeight: 600, marginBottom: '14px' }}>
                {t.paymentSection}
              </h2>
              <div
                style={{
                  border: '1px solid var(--ms-border)',
                  padding: '18px',
                  background: 'var(--ms-surface)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <p style={{ fontSize: '12px', color: 'var(--ms-muted)', display: 'inline-flex', gap: '8px', alignItems: 'center' }}>
                  <Lock size={14} />
                  <span>
                    {language === 'vi'
                      ? 'Thanh toán mã hóa — chế độ mô phỏng đồ án, không nhập số thẻ thật.'
                      : 'Encrypted checkout — demo mode, do not enter live card numbers.'}
                  </span>
                </p>
                <input
                  type="text"
                  placeholder={language === 'vi' ? 'Số Thẻ Thanh Toán' : 'Card Number'}
                  aria-label="Card Number"
                  className="ms-input"
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <input type="text" placeholder="MM / YY" aria-label="Expiry Date" className="ms-input" />
                  <input type="text" placeholder="CVV" aria-label="Security Code" className="ms-input" />
                </div>
              </div>
            </section>

            <button type="submit" className="ms-btn-primary ms-btn-full">
              {t.placeOrder} · {formatPrice(orderTotal)}
            </button>
          </div>

          {/* RIGHT: Desktop Sticky Order Summary */}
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
                paddingBottom: '14px',
                borderBottom: '1px solid var(--ms-border)',
                marginBottom: '16px',
              }}
            >
              {t.orderSummary}
            </h2>

            {bag.length === 0 ? (
              <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '16px' }}>
                {language === 'vi'
                  ? 'Chưa có sản phẩm nào trong giỏ hàng.'
                  : 'No items currently in your shopping bag.'}
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '16px' }}>
                {bag.map((item) => (
                  <div key={item.key} style={{ display: 'grid', gridTemplateColumns: '48px 1fr auto', gap: '12px', alignItems: 'center', fontSize: '13px' }}>
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{ width: '48px', height: '60px', objectFit: 'cover', objectPosition: item.imagePosition ?? 'center top' }}
                    />
                    <div>
                      <p className="ms-serif" style={{ fontSize: '16px', lineHeight: 1.2 }}>
                        {translateProductTitle(item.title, language)}
                      </p>
                      <p style={{ fontSize: '11px', color: 'var(--ms-muted)' }}>
                        {translateColor(item.colorLabel, language)} · {item.size} ·{' '}
                        {language === 'vi' ? 'SL' : 'Qty'} {item.quantity}
                      </p>
                    </div>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
            )}

            <div
              style={{
                borderTop: '1px solid var(--ms-border)',
                paddingTop: '14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                fontSize: '13px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{t.subtotal}</span>
                <span>{formatPrice(bagSubtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{t.shipping}</span>
                <span>{deliveryCost === 0 ? t.complimentary : formatPrice(deliveryCost)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: '16px', paddingTop: '8px', borderTop: '1px solid var(--ms-border)' }}>
                <span>{t.estimatedTotal}</span>
                <span>{formatPrice(orderTotal)}</span>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </main>
  );
};
