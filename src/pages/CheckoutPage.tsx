import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Banknote, Check, ChevronDown, ChevronUp, CreditCard, Lock, QrCode, Smartphone, Wallet } from 'lucide-react';
import { formatPrice } from '../data/slots';
import { useStore } from '../context/StoreContext';
import { apiTrackEvent } from '../services/api';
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
    displayVi: '520.000 VNĐ',
  },
  {
    id: 'next-day',
    label: 'Next-Day Air Delivery',
    labelVi: 'Giao Hỏa Tốc Ngày Hôm Sau',
    cost: 35,
    display: '$35.00',
    displayVi: '910.000 VNĐ',
  },
] as const;

type PaymentMethodId = 'card' | 'cod' | 'vietqr' | 'ewallet' | 'express';

const PAYMENT_METHODS: readonly {
  id: PaymentMethodId;
  labelEn: string;
  labelVi: string;
  badgeEn: string;
  badgeVi: string;
}[] = [
  {
    id: 'card',
    labelEn: 'Credit / Debit Card',
    labelVi: 'Thẻ Tín Dụng / Ghi Nợ',
    badgeEn: 'Visa · Mastercard · AMEX',
    badgeVi: 'Visa · Mastercard · AMEX',
  },
  {
    id: 'cod',
    labelEn: 'Cash on Delivery (COD)',
    labelVi: 'Thanh Toán Khi Nhận Hàng (COD)',
    badgeEn: 'Pay at Door',
    badgeVi: 'Kiểm Hàng & Trả Tiền Mặt',
  },
  {
    id: 'vietqr',
    labelEn: 'Bank Transfer / VietQR',
    labelVi: 'Chuyển Khoản Ngân Hàng / VietQR',
    badgeEn: '24/7 Instant',
    badgeVi: 'Xác Nhận 24/7',
  },
  {
    id: 'ewallet',
    labelEn: 'E-Wallets (MoMo / VNPay / ZaloPay)',
    labelVi: 'Ví Điện Tử (MoMo / VNPay / ZaloPay)',
    badgeEn: 'Instant QR',
    badgeVi: 'Quét Mã Nhanh',
  },
  {
    id: 'express',
    labelEn: 'Apple Pay / PayPal',
    labelVi: 'Apple Pay / PayPal',
    badgeEn: 'Express Pay',
    badgeVi: 'Thanh Toán Quốc Tế',
  },
];

export const CheckoutPage: React.FC = () => {
  const {
    bag,
    bagCount,
    bagSubtotal,
    placeOrder,
    language,
    appliedPromo,
    applyPromoCode,
    clearPromoCode,
    customerProfile,
    savedAddresses,
  } = useStore();
  const t = UI_TEXT[language];
  const location = useLocation();
  const navigate = useNavigate();

  const isConfirmation = location.pathname.endsWith('/confirmation');

  useEffect(() => {
    if (isConfirmation) return;
    void apiTrackEvent('checkout', bag[0]?.slotId, { itemCount: bagCount });
  }, [isConfirmation]);
  const confirmedState = location.state as { paymentLabel?: string; orderId?: string } | null;
  const defaultAddr = savedAddresses.find((a) => a.isDefault) ?? savedAddresses[0];
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [delivery, setDelivery] = useState<'standard' | 'two-day' | 'next-day'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>(
    customerProfile.preferredPayment ?? 'card'
  );
  const [eWalletProvider, setEWalletProvider] = useState<'MoMo' | 'VNPay' | 'ZaloPay'>('MoMo');
  const [expressProvider, setExpressProvider] = useState<'Apple Pay' | 'PayPal'>('Apple Pay');
  const [email, setEmail] = useState(customerProfile.email ?? '');
  const [firstName, setFirstName] = useState(customerProfile.firstName ?? '');
  const [lastName, setLastName] = useState(customerProfile.lastName ?? '');
  const [address, setAddress] = useState(defaultAddr?.address ?? '');
  const [city, setCity] = useState(defaultAddr?.city ?? '');
  const [postal, setPostal] = useState(defaultAddr?.postal ?? '');
  const [checkoutPromoInput, setCheckoutPromoInput] = useState(appliedPromo?.code ?? '');
  const [checkoutPromoMsg, setCheckoutPromoMsg] = useState('');

  const deliveryCost = DELIVERY_OPTIONS.find((d) => d.id === delivery)?.cost ?? 0;
  const discountAmount = appliedPromo
    ? Math.round(bagSubtotal * (appliedPromo.discountPct / 100) * 100) / 100
    : 0;
  const orderTotal = Math.max(0, Math.round((bagSubtotal - discountAmount + deliveryCost) * 100) / 100);

  const selectedPaymentObj = PAYMENT_METHODS.find((m) => m.id === paymentMethod) ?? PAYMENT_METHODS[0];
  const activePaymentDisplay =
    paymentMethod === 'ewallet'
      ? `${language === 'vi' ? 'Ví điện tử' : 'E-Wallet'} (${eWalletProvider})`
      : paymentMethod === 'express'
        ? expressProvider
        : language === 'vi'
          ? selectedPaymentObj.labelVi
          : selectedPaymentObj.labelEn;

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
                Mã đơn hàng <strong>{confirmedState?.orderId ?? '#MS-2026-0001'}</strong>. Cảm ơn bạn đã đặt hàng tại Maison Solène —
                các thiết kế của bạn đang được chuẩn bị trong hộp quà xanh navy độc quyền.
                {confirmedState?.paymentLabel && (
                  <>
                    <br />
                    Phương thức thanh toán: <strong>{confirmedState.paymentLabel}</strong>.
                  </>
                )}
              </>
            ) : (
              <>
                Reference <strong>{confirmedState?.orderId ?? '#MS-2026-0001'}</strong>. Thank you for your Maison Solène order—your
                pieces are being prepared in our signature deep navy gift packaging.
                {confirmedState?.paymentLabel && (
                  <>
                    <br />
                    Payment method: <strong>{confirmedState.paymentLabel}</strong>.
                  </>
                )}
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
    if (bag.length === 0) return;
    const deliveryObj = DELIVERY_OPTIONS.find((d) => d.id === delivery) ?? DELIVERY_OPTIONS[0];
    const created = placeOrder({
      customerName: `${firstName} ${lastName}`.trim() || 'Guest Client',
      customerEmail: email,
      city,
      paymentCategory: paymentMethod,
      paymentLabel: activePaymentDisplay,
      deliveryMethod: language === 'vi' ? deliveryObj.labelVi : deliveryObj.label,
      deliveryCost: deliveryObj.cost,
      promoCode: appliedPromo?.code,
      discountAmount,
    });
    navigate('/checkout/confirmation', {
      state: { paymentLabel: activePaymentDisplay, orderId: created.id },
    });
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
              <span>{formatPrice(orderTotal, language)}</span>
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
                    <span>{formatPrice(item.price * item.quantity, language)}</span>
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

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {PAYMENT_METHODS.map((method) => {
                  const isActive = paymentMethod === method.id;
                  const Icon =
                    method.id === 'card'
                      ? CreditCard
                      : method.id === 'cod'
                        ? Banknote
                        : method.id === 'vietqr'
                          ? QrCode
                          : method.id === 'ewallet'
                            ? Wallet
                            : Smartphone;

                  return (
                    <div
                      key={method.id}
                      style={{
                        border: `1px solid ${isActive ? 'var(--ms-navy)' : 'var(--ms-border)'}`,
                        background: isActive ? 'var(--ms-surface)' : 'var(--ms-canvas)',
                        transition: 'border-color 160ms ease',
                      }}
                    >
                      <label
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '12px',
                          padding: '14px 16px',
                          cursor: 'pointer',
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                          <input
                            type="radio"
                            name="paymentMethod"
                            checked={isActive}
                            onChange={() => setPaymentMethod(method.id)}
                          />
                          <Icon size={16} strokeWidth={1.6} />
                          <span style={{ fontWeight: isActive ? 600 : 400, fontSize: '14px' }}>
                            {language === 'vi' ? method.labelVi : method.labelEn}
                          </span>
                        </span>
                        <span style={{ fontSize: '11px', color: 'var(--ms-muted)', textAlign: 'right' }}>
                          {language === 'vi' ? method.badgeVi : method.badgeEn}
                        </span>
                      </label>

                      {isActive && (
                        <div
                          style={{
                            borderTop: '1px solid var(--ms-border)',
                            padding: '16px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '12px',
                          }}
                        >
                          {method.id === 'card' && (
                            <>
                              <p
                                style={{
                                  fontSize: '12px',
                                  color: 'var(--ms-muted)',
                                  display: 'inline-flex',
                                  gap: '8px',
                                  alignItems: 'center',
                                }}
                              >
                                <Lock size={14} />
                                <span>
                                  {language === 'vi'
                                    ? 'Thanh toán mã hóa — chế độ mô phỏng đồ án, không nhập số thẻ thật.'
                                    : 'Encrypted checkout — demo mode, do not enter live card numbers.'}
                                </span>
                              </p>
                              <input
                                type="text"
                                placeholder={language === 'vi' ? 'Tên Chủ Thẻ' : 'Cardholder Name'}
                                aria-label="Cardholder Name"
                                className="ms-input"
                              />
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
                            </>
                          )}

                          {method.id === 'cod' && (
                            <p style={{ fontSize: '13px', color: 'var(--ms-muted)', lineHeight: 1.6 }}>
                              {language === 'vi'
                                ? 'Thanh toán trực tiếp bằng tiền mặt hoặc quẹt thẻ POS khi nhận hộp quà Maison Solène tại địa chỉ giao hàng. Không phụ thu phí COD.'
                                : 'Pay directly in cash or via mobile POS upon receiving your Maison Solène delivery. Complimentary COD service with zero extra fee.'}
                            </p>
                          )}

                          {method.id === 'vietqr' && (
                            <div
                              style={{
                                display: 'grid',
                                gridTemplateColumns: 'auto 1fr',
                                gap: '16px',
                                alignItems: 'center',
                              }}
                            >
                              <div
                                aria-label="VietQR preview"
                                style={{
                                  width: '92px',
                                  height: '92px',
                                  background: '#FFFFFF',
                                  border: '1px solid var(--ms-border)',
                                  padding: '8px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  color: 'var(--ms-navy)',
                                }}
                              >
                                <QrCode size={72} strokeWidth={1.3} />
                              </div>
                              <div style={{ fontSize: '12.5px', lineHeight: 1.7, color: 'var(--ms-navy)' }}>
                                <p>
                                  <strong>{language === 'vi' ? 'Ngân hàng:' : 'Bank:'}</strong> Vietcombank (VCB)
                                </p>
                                <p>
                                  <strong>{language === 'vi' ? 'Số tài khoản:' : 'Account No:'}</strong> 0071 0009 86868
                                </p>
                                <p>
                                  <strong>{language === 'vi' ? 'Chủ tài khoản:' : 'Beneficiary:'}</strong> MAISON SOLÈNE ATELIER
                                </p>
                                <p>
                                  <strong>{language === 'vi' ? 'Nội dung CK:' : 'Reference:'}</strong> MS-2026-0001
                                </p>
                              </div>
                            </div>
                          )}

                          {method.id === 'ewallet' && (
                            <>
                              <p style={{ fontSize: '12.5px', color: 'var(--ms-muted)' }}>
                                {language === 'vi'
                                  ? 'Chọn ví điện tử để quét mã QR thanh toán nhanh:'
                                  : 'Choose your preferred Vietnamese e-wallet:'}
                              </p>
                              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                {(['MoMo', 'VNPay', 'ZaloPay'] as const).map((provider) => (
                                  <button
                                    key={provider}
                                    type="button"
                                    className={`ms-pill ms-pill-outline ${eWalletProvider === provider ? 'is-active' : ''}`}
                                    aria-pressed={eWalletProvider === provider}
                                    onClick={() => setEWalletProvider(provider)}
                                  >
                                    {provider}
                                  </button>
                                ))}
                              </div>
                              <p style={{ fontSize: '12px', color: 'var(--ms-muted)' }}>
                                {language === 'vi'
                                  ? `Sau khi bấm Đặt Hàng, hệ thống sẽ tạo mã QR thanh toán qua ví ${eWalletProvider} (chế độ mô phỏng).`
                                  : `After placing your order, an instant ${eWalletProvider} QR prompt will be generated (demo mode).`}
                              </p>
                            </>
                          )}

                          {method.id === 'express' && (
                            <>
                              <p style={{ fontSize: '12.5px', color: 'var(--ms-muted)' }}>
                                {language === 'vi'
                                  ? 'Chọn cổng thanh toán quốc tế nhanh:'
                                  : 'Select your express digital payment wallet:'}
                              </p>
                              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                {(['Apple Pay', 'PayPal'] as const).map((provider) => (
                                  <button
                                    key={provider}
                                    type="button"
                                    className={`ms-pill ms-pill-outline ${expressProvider === provider ? 'is-active' : ''}`}
                                    aria-pressed={expressProvider === provider}
                                    onClick={() => setExpressProvider(provider)}
                                  >
                                    {provider}
                                  </button>
                                ))}
                              </div>
                              <p style={{ fontSize: '12px', color: 'var(--ms-muted)' }}>
                                {language === 'vi'
                                  ? `Xác thực nhanh bằng ${expressProvider} với bảo mật sinh trắc học (chế độ mô phỏng).`
                                  : `Authorize securely in one step with ${expressProvider} (demo mode).`}
                              </p>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {bag.length === 0 && (
              <div
                role="alert"
                style={{
                  padding: '14px 16px',
                  background: '#FEF2F2',
                  borderLeft: '3px solid #DC2626',
                  color: '#991B1B',
                  fontSize: '13.5px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '10px',
                }}
              >
                <span>
                  {language === 'vi'
                    ? 'Giỏ hàng của bạn đang trống. Vui lòng thêm ít nhất 1 sản phẩm trước khi đặt hàng.'
                    : 'Your shopping bag is currently empty. Please add at least one piece before placing an order.'}
                </span>
                <Link
                  to="/category/women"
                  className="ms-link-underline"
                  style={{ color: '#991B1B', fontWeight: 600 }}
                >
                  {language === 'vi' ? 'Tiếp tục mua sắm →' : 'Explore Collection →'}
                </Link>
              </div>
            )}

            <button
              type="submit"
              disabled={bag.length === 0}
              className="ms-btn-primary ms-btn-full"
              style={bag.length === 0 ? { opacity: 0.5, cursor: 'not-allowed' } : undefined}
            >
              {t.placeOrder} · {formatPrice(orderTotal, language)}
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
                    <span>{formatPrice(item.price * item.quantity, language)}</span>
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
                <span>{formatPrice(bagSubtotal, language)}</span>
              </div>
              {appliedPromo && discountAmount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--ms-success)' }}>
                  <span>
                    {language === 'vi'
                      ? `Ưu đãi (${appliedPromo.code} · -${appliedPromo.discountPct}%)`
                      : `Promo (${appliedPromo.code} · -${appliedPromo.discountPct}%)`}
                  </span>
                  <span>-{formatPrice(discountAmount, language)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{t.shipping}</span>
                <span>{deliveryCost === 0 ? t.complimentary : formatPrice(deliveryCost, language)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, fontSize: '16px', paddingTop: '8px', borderTop: '1px solid var(--ms-border)' }}>
                <span>{t.estimatedTotal}</span>
                <span>{formatPrice(orderTotal, language)}</span>
              </div>
            </div>

            {/* Inline Promo Code Box in Checkout */}
            <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid var(--ms-border)' }}>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input
                  type="text"
                  value={checkoutPromoInput}
                  onChange={(e) => setCheckoutPromoInput(e.target.value)}
                  placeholder={language === 'vi' ? 'Mã ưu đãi (VD: SOLENE10)' : 'Promo code (e.g. SOLENE10)'}
                  className="ms-input"
                  style={{ minHeight: '38px', fontSize: '12px' }}
                />
                <button
                  type="button"
                  className="ms-btn-outline"
                  style={{ minHeight: '38px', paddingInline: '12px', fontSize: '11px' }}
                  onClick={() => {
                    const clean = checkoutPromoInput.trim().toUpperCase();
                    if (!clean) {
                      clearPromoCode();
                      setCheckoutPromoMsg('');
                      return;
                    }
                    const ok = applyPromoCode(clean);
                    setCheckoutPromoMsg(
                      ok
                        ? language === 'vi'
                          ? `Đã áp dụng ${ok.code} (-${ok.discountPct}%)`
                          : `Applied ${ok.code} (-${ok.discountPct}%)`
                        : language === 'vi'
                          ? 'Mã không hợp lệ hoặc đã tắt.'
                          : 'Invalid or inactive code.'
                    );
                  }}
                >
                  {t.apply}
                </button>
              </div>
              {checkoutPromoMsg && (
                <p style={{ fontSize: '11.5px', color: 'var(--ms-muted)', marginTop: '6px' }}>{checkoutPromoMsg}</p>
              )}
            </div>
          </aside>
        </form>
      </div>
    </main>
  );
};
