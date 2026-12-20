import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, CreditCard, MapPin, Package, ShieldCheck, Trash2, User } from 'lucide-react';
import { formatPrice, getSlotsByDepartment } from '../data/slots';
import { useStore } from '../context/StoreContext';
import { BrandLogo } from '../components/BrandLogo';
import { ProductSlotCard } from '../components/EmptySlots';
import type { OrderStatus, PaymentCategory } from '../data/adminData';

const ORDER_STATUS_LABEL: Record<OrderStatus, { en: string; vi: string; bg: string; fg: string }> = {
  pending: { en: 'Pending Confirmation', vi: 'Chờ Xác Nhận', bg: '#FEF3C7', fg: '#92400E' },
  packing: { en: 'Packing (Navy Box)', vi: 'Đang Đóng Gói', bg: 'rgba(197,168,105,0.22)', fg: '#70541F' },
  shipping: { en: 'In Transit', vi: 'Đang Giao Hàng', bg: 'rgba(4,30,58,0.09)', fg: '#041E3A' },
  completed: { en: 'Delivered', vi: 'Hoàn Tất', bg: '#E6F4EA', fg: '#137333' },
  cancelled: { en: 'Cancelled', vi: 'Đã Hủy', bg: '#FCE8E6', fg: '#A50E0E' },
  returned: { en: 'Returned', vi: 'Đổi / Trả', bg: '#FCE8E6', fg: '#A50E0E' },
};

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

const ACCOUNT_TAB_VI: Record<AccountTab, string> = {
  Overview: 'Tổng Quan',
  Wishlist: 'Yêu Thích',
  'Orders/Returns': 'Đơn Hàng & Đổi Trả',
  'MS Wardrobe': 'Tủ Đồ MS',
  Profile: 'Hồ Sơ',
  Addresses: 'Địa Chỉ',
  Payments: 'Thanh Toán',
};

const STYLE_PREFERENCES = [
  { id: 'Quiet Luxury', vi: 'Quiet Luxury (Thanh lịch tối giản)', en: 'Quiet Luxury' },
  { id: 'Classic Tailoring', vi: 'May đo cổ điển (Công sở)', en: 'Classic Tailoring' },
  { id: 'Weekend Resort', vi: 'Dạo phố & Nghỉ dưỡng', en: 'Weekend Resort' },
  { id: 'Evening', vi: 'Dạ tiệc & Sự kiện', en: 'Evening & Black-Tie' },
] as const;

const ACCOUNT_PAYMENT_OPTIONS: readonly {
  id: PaymentCategory;
  vi: string;
  en: string;
  subVi: string;
  subEn: string;
}[] = [
  { id: 'vietqr', vi: 'Chuyển Khoản Ngân Hàng / VietQR', en: 'Bank Transfer / VietQR', subVi: 'Quét mã QR 24/7, xác nhận tức thì', subEn: '24/7 instant QR confirmation' },
  { id: 'ewallet', vi: 'Ví Điện Tử (MoMo / VNPay / ZaloPay)', en: 'E-Wallets (MoMo / VNPay / ZaloPay)', subVi: 'Thanh toán nhanh trên di động', subEn: 'Fast mobile wallet QR checkout' },
  { id: 'card', vi: 'Thẻ Tín Dụng / Ghi Nợ (Visa · Mastercard · AMEX)', en: 'Credit / Debit Card (Visa · Mastercard · AMEX)', subVi: 'Mã hóa bảo mật chuẩn PCI', subEn: 'Encrypted card processing' },
  { id: 'cod', vi: 'Thanh Toán Khi Nhận Hàng (COD)', en: 'Cash on Delivery (COD)', subVi: 'Kiểm tra hộp quà & trả tiền mặt', subEn: 'Inspect package & pay at door' },
  { id: 'express', vi: 'Apple Pay / PayPal', en: 'Apple Pay / PayPal', subVi: 'Thanh toán quốc tế 1 chạm', subEn: 'One-tap international express pay' },
];

export const AccountPage: React.FC = () => {
  const {
    accountMode,
    setAccountMode,
    wishlistIds,
    language,
    orders,
    updateOrderStatus,
    getEffectiveSlotById,
    recentlyViewedIds,
    customerProfile,
    updateCustomerProfile,
    savedAddresses,
    addSavedAddress,
    deleteSavedAddress,
    setDefaultAddress,
  } = useStore();
  const [activeTab, setActiveTab] = useState<AccountTab>('Overview');
  const [authMsg, setAuthMsg] = useState('');
  const [orderQuery, setOrderQuery] = useState('');

  // Profile form state
  const [profFirst, setProfFirst] = useState(customerProfile.firstName);
  const [profLast, setProfLast] = useState(customerProfile.lastName);
  const [profEmail, setProfEmail] = useState(customerProfile.email);
  const [profPhone, setProfPhone] = useState(customerProfile.phone);
  const [profileSavedMsg, setProfileSavedMsg] = useState('');

  // Address form state
  const [addrName, setAddrName] = useState('');
  const [addrLine, setAddrLine] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrPostal, setAddrPostal] = useState('');
  const [addrSavedMsg, setAddrSavedMsg] = useState('');

  const wishedSlots = wishlistIds
    .map((id) => getEffectiveSlotById(id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const realRecentlyViewed = useMemo(
    () =>
      recentlyViewedIds
        .map((id) => getEffectiveSlotById(id))
        .filter((s): s is NonNullable<typeof s> => Boolean(s)),
    [recentlyViewedIds, getEffectiveSlotById]
  );
  const wardrobeSlots =
    realRecentlyViewed.length > 0 ? realRecentlyViewed : getSlotsByDepartment('women').slice(0, 4);

  const filteredOrders = useMemo(() => {
    const q = orderQuery.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter(
      (o) =>
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerEmail.toLowerCase().includes(q)
    );
  }, [orders, orderQuery]);

  const hasProfileDetails = Boolean(customerProfile.firstName.trim() || customerProfile.email.trim());
  const hasSavedAddress = savedAddresses.length > 0;
  const hasStylePref = Boolean(customerProfile.preferredStyle);
  const completedSteps = Number(hasProfileDetails) + Number(hasSavedAddress) + Number(hasStylePref);
  const profileCompletionPct = Math.round((completedSteps / 3) * 100);
  const displayName = [customerProfile.firstName, customerProfile.lastName].filter(Boolean).join(' ').trim();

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
            {language === 'vi' ? 'TÀI KHOẢN MAISON SOLÈNE' : 'MAISON SOLÈNE ACCOUNT'}
          </span>
          <div style={{ display: 'inline-flex', gap: '8px' }}>
            <button
              type="button"
              className={`ms-pill ms-pill-outline ${accountMode === 'member' ? 'is-active' : ''}`}
              style={{ minHeight: '32px', fontSize: '12px', paddingInline: '14px' }}
              onClick={() => setAccountMode('member')}
            >
              {language === 'vi' ? 'Trang Thành Viên' : 'Member Dashboard'}
            </button>
            <button
              type="button"
              className={`ms-pill ms-pill-outline ${accountMode === 'guest' ? 'is-active' : ''}`}
              style={{ minHeight: '32px', fontSize: '12px', paddingInline: '14px' }}
              onClick={() => setAccountMode('guest')}
            >
              {language === 'vi' ? 'Đăng Nhập / Đăng Ký' : 'Sign In / Register'}
            </button>
            <Link
              to="/admin"
              className="ms-pill ms-pill-outline"
              style={{
                minHeight: '32px',
                fontSize: '12px',
                paddingInline: '14px',
                borderColor: 'var(--ms-gold)',
                color: 'var(--ms-gold-text)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <ShieldCheck size={13} />
              <span>{language === 'vi' ? 'Trang Quản Trị (Admin)' : 'Admin Portal'}</span>
            </Link>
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
                {language === 'vi' ? 'Đăng Nhập' : 'Sign In'}
              </h1>
              <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '24px' }}>
                {language === 'vi'
                  ? 'Truy cập danh sách yêu thích, lịch hẹn thử đồ riêng và lịch sử đơn hàng của bạn.'
                  : 'Access your saved wishlist pieces, private appointments, and order archive.'}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <input
                  type="email"
                  placeholder={language === 'vi' ? 'Địa Chỉ Email' : 'Email Address'}
                  className="ms-input"
                  required
                />
                <input
                  type="password"
                  placeholder={language === 'vi' ? 'Mật Khẩu' : 'Password'}
                  className="ms-input"
                  required
                />
                <button type="submit" className="ms-btn-primary ms-btn-full">
                  {language === 'vi' ? 'ĐĂNG NHẬP' : 'SIGN IN'}
                </button>
              </div>
            </form>

            {/* Create Account */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setAuthMsg(
                  language === 'vi'
                    ? 'Chào mừng đến với Maison Solène — hồ sơ thành viên của bạn đã sẵn sàng.'
                    : 'Welcome to Maison Solène — your member profile is ready.'
                );
                setAccountMode('member');
              }}
              style={{ background: 'var(--ms-surface)', padding: '32px 28px' }}
            >
              <h2 className="ms-serif" style={{ fontSize: '30px', marginBottom: '8px' }}>
                {language === 'vi' ? 'Tạo Tài Khoản' : 'Create an Account'}
              </h2>
              <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '20px' }}>
                {language === 'vi'
                  ? 'Tận hưởng giao hàng miễn phí, gợi ý tủ đồ cá nhân và quyền tiếp cận sớm các bộ sưu tập Maison Solène.'
                  : 'Enjoy complimentary shipping, personalized wardrobe curation, and early access to seasonal Maison Solène collections.'}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <input
                  type="text"
                  placeholder={language === 'vi' ? 'Họ và Tên' : 'Full Name'}
                  className="ms-input"
                  required
                />
                <input
                  type="email"
                  placeholder={language === 'vi' ? 'Địa Chỉ Email' : 'Email Address'}
                  className="ms-input"
                  required
                />
                <input
                  type="password"
                  placeholder={language === 'vi' ? 'Tạo Mật Khẩu' : 'Create Password'}
                  className="ms-input"
                  required
                />
                <button type="submit" className="ms-btn-outline ms-btn-full">
                  {language === 'vi' ? 'TẠO TÀI KHOẢN' : 'CREATE ACCOUNT'}
                </button>
              </div>
              {authMsg && <p style={{ fontSize: '12px', marginTop: '10px' }}>{authMsg}</p>}
            </form>
          </div>
        </div>
      ) : (
        /* MEMBER DASHBOARD VIEW */
        <div>
          <section className="ms-account-hero">
            <div className="ms-container">
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px', flexWrap: 'wrap' }}>
                <h1 className="ms-serif" style={{ fontSize: 'clamp(32px, 4.5vw, 44px)' }}>
                  {displayName
                    ? language === 'vi'
                      ? `Chào mừng trở lại, ${displayName}`
                      : `Welcome back, ${displayName}`
                    : language === 'vi'
                      ? 'Chào mừng trở lại, Quý khách'
                      : 'Welcome back, Guest'}
                </h1>
                <button
                  type="button"
                  onClick={() => setAccountMode('guest')}
                  style={{ fontSize: '12px', textDecoration: 'underline' }}
                >
                  {language === 'vi' ? 'Đăng Xuất' : 'Sign Out'}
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
                    {language === 'vi' ? ACCOUNT_TAB_VI[tab] : tab}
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
                      {language === 'vi' ? 'Đơn Hàng Tiếp Theo' : 'Your Next Purchase'}
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('Orders/Returns')}
                      style={{ fontSize: '12px', textDecoration: 'underline' }}
                    >
                      {language === 'vi' ? 'Xem Tất Cả Đơn Hàng' : 'View All Orders'}
                    </button>
                  </div>

                  <div
                    style={{
                      border: '1px solid var(--ms-border)',
                      padding: orders.length > 0 ? '22px' : '44px 24px',
                      textAlign: orders.length > 0 ? 'left' : 'center',
                      background: 'var(--ms-canvas)',
                    }}
                  >
                    {orders.length > 0 ? (
                      (() => {
                        const latest = orders[0];
                        const st = ORDER_STATUS_LABEL[latest.status] ?? ORDER_STATUS_LABEL.pending;
                        return (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                              <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--ms-navy)' }}>
                                {latest.id}
                              </strong>
                              <span
                                style={{
                                  fontSize: '11px',
                                  fontWeight: 600,
                                  padding: '3px 10px',
                                  borderRadius: '999px',
                                  background: st.bg,
                                  color: st.fg,
                                }}
                              >
                                {language === 'vi' ? st.vi : st.en}
                              </span>
                            </div>
                            <p style={{ fontSize: '12px', color: 'var(--ms-muted)' }}>
                              {latest.createdAt} · {latest.paymentLabel} · {latest.city}
                            </p>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingBlock: '8px', borderTop: '1px solid var(--ms-border)', borderBottom: '1px solid var(--ms-border)' }}>
                              {latest.items.slice(0, 2).map((it, idx) => (
                                <div key={`${latest.id}-${idx}`} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12.5px' }}>
                                  <img src={it.image} alt={it.title} style={{ width: '40px', height: '50px', objectFit: 'cover', borderRadius: '2px' }} />
                                  <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: 500 }}>{it.title}</div>
                                    <div style={{ fontSize: '11px', color: 'var(--ms-muted)' }}>
                                      {it.colorLabel} · {it.size} × {it.quantity}
                                    </div>
                                  </div>
                                  <span>{formatPrice(it.price * it.quantity, language)}</span>
                                </div>
                              ))}
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <span style={{ fontSize: '12px', color: 'var(--ms-muted)' }}>
                                {language === 'vi' ? `Tổng cộng (${orders.length} đơn trong hệ thống)` : `Order Total (${orders.length} total)`}
                              </span>
                              <strong style={{ fontSize: '15px', color: 'var(--ms-navy)' }}>{formatPrice(latest.total, language)}</strong>
                            </div>
                            <button
                              type="button"
                              onClick={() => setActiveTab('Orders/Returns')}
                              className="ms-btn-outline ms-btn-full"
                              style={{ marginTop: '4px' }}
                            >
                              {language === 'vi' ? `XEM TẤT CẢ ${orders.length} ĐƠN HÀNG` : `VIEW ALL ${orders.length} ORDERS`}
                            </button>
                          </div>
                        );
                      })()
                    ) : (
                      <>
                        <Package size={28} strokeWidth={1.3} style={{ marginInline: 'auto', marginBottom: '12px' }} />
                        <h3 className="ms-serif" style={{ fontSize: '26px', marginBottom: '8px' }}>
                          {language === 'vi' ? 'Chưa Có Đơn Hàng Gần Đây' : 'No Recent Orders'}
                        </h3>
                        <p style={{ fontSize: '13px', color: 'var(--ms-muted)', maxWidth: '340px', marginInline: 'auto', marginBottom: '22px' }}>
                          {language === 'vi'
                            ? 'Bạn chưa có lịch sử đơn hàng nào. Hãy bắt đầu khám phá các bộ sưu tập Maison Solène bên dưới.'
                            : "There's no order history for you at this time. Start exploring Maison Solène collections below."}
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
                          <Link to="/category/men" className="ms-pill">
                            {language === 'vi' ? 'NAM' : 'MENS'}
                          </Link>
                          <Link to="/category/women" className="ms-pill">
                            {language === 'vi' ? 'NỮ' : 'WOMENS'}
                          </Link>
                          <Link to="/category/kids-baby" className="ms-pill">
                            {language === 'vi' ? 'TRẺ EM & BÉ' : 'KIDS & BABY'}
                          </Link>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Right Card: My Profile with Circular Maison Solène Logo Crest */}
                <div>
                  <h2 className="ms-serif" style={{ fontSize: '26px', marginBottom: '14px' }}>
                    {language === 'vi' ? 'Hồ Sơ Của Tôi' : 'My Profile'}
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
                      {language === 'vi' ? 'HỒ SƠ CỦA BẠN ĐÃ HOÀN THIỆN' : 'YOUR PROFILE IS'}
                    </p>
                    <p style={{ fontSize: '18px', fontWeight: 600, marginBlock: '4px 8px' }}>
                      {language === 'vi' ? `${profileCompletionPct}% HOÀN TẤT` : `${profileCompletionPct}% COMPLETE`}
                    </p>
                    <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginBottom: '20px' }}>
                      {language === 'vi'
                        ? 'Chỉnh sửa hồ sơ bất cứ lúc nào để cá nhân hóa trải nghiệm Maison Solène của bạn.'
                        : 'Edit your profile at any time to personalize your Maison Solène experience.'}
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {[
                        {
                          label: language === 'vi' ? 'THÊM THÔNG TIN HỒ SƠ' : 'ADD PROFILE DETAILS',
                          tab: 'Profile' as AccountTab,
                          done: hasProfileDetails,
                        },
                        {
                          label: language === 'vi' ? 'THÊM ĐỊA CHỈ GIAO HÀNG' : 'ADD ADDRESS',
                          tab: 'Addresses' as AccountTab,
                          done: hasSavedAddress,
                        },
                        {
                          label: language === 'vi' ? 'THÊM PHONG CÁCH CÁ NHÂN' : 'ADD MY STYLE',
                          tab: 'MS Wardrobe' as AccountTab,
                          done: hasStylePref,
                        },
                      ].map((row) => (
                        <button
                          key={row.tab}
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
                              width: '18px',
                              height: '18px',
                              borderRadius: '999px',
                              border: `1.5px solid ${row.done ? '#15803D' : 'var(--ms-navy)'}`,
                              background: row.done ? '#15803D' : 'transparent',
                              color: '#FFFFFF',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {row.done && <Check size={11} strokeWidth={2.4} />}
                          </span>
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
                  {language === 'vi' ? `Thiết Kế Đã Lưu (${wishedSlots.length})` : `Saved Pieces (${wishedSlots.length})`}
                </h2>
                {wishedSlots.length === 0 ? (
                  <p style={{ color: 'var(--ms-muted)' }}>
                    {language === 'vi'
                      ? 'Chạm vào biểu tượng trái tim trên bất kỳ thiết kế nào để lưu lại tại đây.'
                      : 'Tap the heart icon on any piece while browsing to save it here.'}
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
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
                  <div>
                    <h2 className="ms-serif" style={{ fontSize: '28px' }}>
                      {language === 'vi' ? `Lịch Sử Đơn Hàng & Đổi Trả (${filteredOrders.length})` : `Orders & Returns (${filteredOrders.length})`}
                    </h2>
                    <span style={{ fontSize: '12px', color: 'var(--ms-muted)' }}>
                      {language === 'vi' ? 'Trạng thái đồng bộ trực tiếp với hệ thống Quản Trị' : 'Live order status synced with Maison Solène Operations'}
                    </span>
                  </div>
                  <input
                    type="text"
                    value={orderQuery}
                    onChange={(e) => setOrderQuery(e.target.value)}
                    aria-label={language === 'vi' ? 'Tra cứu mã đơn hàng' : 'Lookup order'}
                    placeholder={
                      language === 'vi'
                        ? 'Tra cứu mã đơn (#MS-...), tên hoặc email...'
                        : 'Lookup Order ID (#MS-...), name, or email...'
                    }
                    className="ms-input"
                    style={{ maxWidth: '320px' }}
                  />
                </div>
                {filteredOrders.length === 0 ? (
                  <div style={{ border: '1px solid var(--ms-border)', padding: '36px 24px', textAlign: 'center' }}>
                    <Package size={26} strokeWidth={1.4} style={{ marginInline: 'auto', marginBottom: '10px' }} />
                    <p style={{ fontSize: '13px', color: 'var(--ms-muted)' }}>
                      {orderQuery.trim()
                        ? language === 'vi'
                          ? `Không tìm thấy đơn hàng khớp với "${orderQuery}".`
                          : `No orders matching "${orderQuery}".`
                        : language === 'vi'
                          ? 'Các đơn hàng đã hoàn tất và phiếu đổi trả miễn phí Maison Solène sẽ hiển thị tại đây.'
                          : 'Your completed Maison Solène orders and complimentary return labels will appear here.'}
                    </p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {filteredOrders.map((ord) => {
                      const st = ORDER_STATUS_LABEL[ord.status] ?? ORDER_STATUS_LABEL.pending;
                      return (
                        <article key={ord.id} style={{ border: '1px solid var(--ms-border)', padding: '20px', background: '#FFFFFF' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '10px' }}>
                            <div>
                              <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '13.5px', color: 'var(--ms-navy)' }}>
                                {ord.id}
                              </strong>
                              <span style={{ fontSize: '12px', color: 'var(--ms-muted)', marginLeft: '10px' }}>
                                {ord.createdAt} · {ord.customerName}
                              </span>
                            </div>
                            <span
                              style={{
                                fontSize: '11px',
                                fontWeight: 600,
                                padding: '4px 11px',
                                borderRadius: '999px',
                                background: st.bg,
                                color: st.fg,
                              }}
                            >
                              {language === 'vi' ? st.vi : st.en}
                            </span>
                          </div>

                          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', paddingBlock: '12px', borderTop: '1px solid var(--ms-border)', borderBottom: '1px solid var(--ms-border)' }}>
                            {ord.items.map((it, idx) => (
                              <div key={`${ord.id}-${idx}`} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px' }}>
                                <img src={it.image} alt={it.title} style={{ width: '48px', height: '60px', objectFit: 'cover', borderRadius: '2px' }} />
                                <div style={{ flex: 1 }}>
                                  <Link to={`/product/${it.slotId}`} style={{ fontWeight: 500, color: 'var(--ms-navy)' }}>
                                    {it.title}
                                  </Link>
                                  <div style={{ fontSize: '11.5px', color: 'var(--ms-muted)' }}>
                                    SKU {it.sku} · {it.colorLabel} · {language === 'vi' ? 'Cỡ' : 'Size'} {it.size} × {it.quantity}
                                  </div>
                                </div>
                                <strong>{formatPrice(it.price * it.quantity, language)}</strong>
                              </div>
                            ))}
                          </div>

                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginTop: '12px', fontSize: '12.5px' }}>
                            <span style={{ color: 'var(--ms-muted)' }}>
                              {ord.paymentLabel} · {ord.deliveryMethod} · {ord.city}
                            </span>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                              {ord.status === 'pending' && (
                                <button
                                  type="button"
                                  onClick={() => updateOrderStatus(ord.id, 'cancelled')}
                                  style={{
                                    fontSize: '12px',
                                    color: '#A50E0E',
                                    textDecoration: 'underline',
                                    fontWeight: 600,
                                  }}
                                >
                                  {language === 'vi' ? 'Hủy đơn hàng' : 'Cancel Order'}
                                </button>
                              )}
                              {ord.status === 'completed' && (
                                <button
                                  type="button"
                                  onClick={() => updateOrderStatus(ord.id, 'returned')}
                                  style={{
                                    fontSize: '12px',
                                    color: 'var(--ms-navy)',
                                    textDecoration: 'underline',
                                    fontWeight: 600,
                                  }}
                                >
                                  {language === 'vi' ? 'Yêu cầu Đổi / Trả (30 ngày)' : 'Request 30-Day Return'}
                                </button>
                              )}
                              <strong style={{ fontSize: '15px', color: 'var(--ms-navy)' }}>
                                {language === 'vi' ? 'Tổng thanh toán: ' : 'Total: '}
                                {formatPrice(ord.total, language)}
                              </strong>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'MS Wardrobe' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ border: '1px solid var(--ms-border)', padding: '28px 24px', background: '#FFFFFF' }}>
                  <h2 className="ms-serif" style={{ fontSize: '24px', marginBottom: '8px' }}>
                    {language === 'vi' ? 'Phong Cách Cá Nhân Của Bạn' : 'Your Style Profile'}
                  </h2>
                  <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '16px' }}>
                    {language === 'vi'
                      ? 'Chọn phong cách yêu thích để cá nhân hóa gợi ý tủ đồ và trợ lý AI Maison Solène.'
                      : 'Select your preferred aesthetic to personalize Maison Solène styling suggestions.'}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    {STYLE_PREFERENCES.map((st) => {
                      const active = customerProfile.preferredStyle === st.id;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          aria-pressed={active}
                          className={`ms-pill ms-pill-outline ${active ? 'is-active' : ''}`}
                          onClick={() => updateCustomerProfile({ preferredStyle: st.id })}
                        >
                          {language === 'vi' ? st.vi : st.en}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div style={{ border: '1px solid var(--ms-border)', padding: '28px 24px', background: '#FFFFFF' }}>
                  <h2 className="ms-serif" style={{ fontSize: '26px', marginBottom: '8px' }}>
                    {realRecentlyViewed.length > 0
                      ? language === 'vi'
                        ? `Sản Phẩm Bạn Vừa Xem (${realRecentlyViewed.length})`
                        : `Recently Viewed Pieces (${realRecentlyViewed.length})`
                      : language === 'vi'
                        ? 'Gợi Ý Tủ Đồ MS Dành Cho Bạn'
                        : 'Curated MS Wardrobe Picks'}
                  </h2>
                  <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '20px' }}>
                    {realRecentlyViewed.length > 0
                      ? language === 'vi'
                        ? 'Tự động lưu từ lịch sử duyệt sản phẩm thực tế của bạn.'
                        : 'Automatically tracked from your live Maison Solène browsing history.'
                      : language === 'vi'
                        ? 'Khi bạn xem chi tiết bất kỳ sản phẩm nào, lịch sử xem của bạn sẽ tự động hiển thị tại đây.'
                        : 'Browse any product detail page to build your personal recently viewed archive.'}
                  </p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '12px' }}>
                    {wardrobeSlots.map((slot) => (
                      <ProductSlotCard key={slot.id} slot={slot} compact />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'Profile' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  updateCustomerProfile({
                    firstName: profFirst.trim(),
                    lastName: profLast.trim(),
                    email: profEmail.trim(),
                    phone: profPhone.trim(),
                  });
                  setProfileSavedMsg(
                    language === 'vi'
                      ? 'Đã lưu hồ sơ thành viên và đồng bộ cho lần thanh toán tiếp theo.'
                      : 'Member profile saved and synced for faster checkout.'
                  );
                }}
                style={{ maxWidth: '560px', border: '1px solid var(--ms-border)', padding: '28px', background: '#FFFFFF' }}
              >
                <h2 className="ms-serif" style={{ fontSize: '26px', marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <User size={20} strokeWidth={1.5} />
                  <span>{language === 'vi' ? 'Hồ Sơ Cá Nhân' : 'Personal Profile'}</span>
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <input
                    type="text"
                    value={profFirst}
                    onChange={(e) => setProfFirst(e.target.value)}
                    placeholder={language === 'vi' ? 'Tên' : 'First Name'}
                    aria-label={language === 'vi' ? 'Tên' : 'First Name'}
                    className="ms-input"
                  />
                  <input
                    type="text"
                    value={profLast}
                    onChange={(e) => setProfLast(e.target.value)}
                    placeholder={language === 'vi' ? 'Họ' : 'Last Name'}
                    aria-label={language === 'vi' ? 'Họ' : 'Last Name'}
                    className="ms-input"
                  />
                  <input
                    type="email"
                    value={profEmail}
                    onChange={(e) => setProfEmail(e.target.value)}
                    placeholder={language === 'vi' ? 'Địa Chỉ Email' : 'Email Address'}
                    aria-label={language === 'vi' ? 'Địa Chỉ Email' : 'Email Address'}
                    className="ms-input"
                  />
                  <input
                    type="tel"
                    value={profPhone}
                    onChange={(e) => setProfPhone(e.target.value)}
                    placeholder={language === 'vi' ? 'Số Điện Thoại (VD: 0901 234 567)' : 'Phone Number'}
                    aria-label={language === 'vi' ? 'Số Điện Thoại' : 'Phone Number'}
                    className="ms-input"
                  />
                  <button type="submit" className="ms-btn-primary">
                    {language === 'vi' ? 'LƯU HỒ SƠ' : 'SAVE PROFILE'}
                  </button>
                  {profileSavedMsg && (
                    <p role="status" style={{ fontSize: '13px', color: '#14532D', fontWeight: 500 }}>
                      ✓ {profileSavedMsg}
                    </p>
                  )}
                </div>
              </form>
            )}

            {activeTab === 'Addresses' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '24px' }}>
                <div style={{ border: '1px solid var(--ms-border)', padding: '28px', background: '#FFFFFF' }}>
                  <h2 className="ms-serif" style={{ fontSize: '26px', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <MapPin size={20} strokeWidth={1.5} />
                    <span>{language === 'vi' ? `Địa Chỉ Đã Lưu (${savedAddresses.length})` : `Saved Addresses (${savedAddresses.length})`}</span>
                  </h2>
                  {savedAddresses.length === 0 ? (
                    <p style={{ fontSize: '13px', color: 'var(--ms-muted)' }}>
                      {language === 'vi'
                        ? 'Chưa có địa chỉ giao hàng nào được lưu. Thêm địa chỉ ở biểu mẫu bên cạnh để tự động điền khi thanh toán.'
                        : 'No shipping addresses saved yet. Add an address using the form to auto-fill at checkout.'}
                    </p>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {savedAddresses.map((addr) => (
                        <div
                          key={addr.id}
                          style={{
                            padding: '14px',
                            border: `1px solid ${addr.isDefault ? 'var(--ms-navy)' : 'var(--ms-border)'}`,
                            background: addr.isDefault ? '#FAF9F6' : '#FFFFFF',
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                            <strong style={{ fontSize: '14px' }}>{addr.fullName}</strong>
                            {addr.isDefault && (
                              <span style={{ fontSize: '11px', fontWeight: 600, padding: '2px 8px', background: '#DCFCE7', color: '#14532D' }}>
                                {language === 'vi' ? 'Mặc định' : 'Default'}
                              </span>
                            )}
                          </div>
                          <p style={{ fontSize: '13px', color: 'var(--ms-ink-soft)', marginTop: '4px' }}>
                            {addr.address}, {addr.city} {addr.postal}
                          </p>
                          <div style={{ display: 'flex', gap: '12px', marginTop: '10px', alignItems: 'center' }}>
                            {!addr.isDefault && (
                              <button
                                type="button"
                                className="ms-link-underline"
                                style={{ fontSize: '12px' }}
                                onClick={() => setDefaultAddress(addr.id)}
                              >
                                {language === 'vi' ? 'Đặt làm mặc định' : 'Set as default'}
                              </button>
                            )}
                            <button
                              type="button"
                              aria-label={`Delete address ${addr.fullName}`}
                              style={{ fontSize: '12px', color: '#A50E0E', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                              onClick={() => deleteSavedAddress(addr.id)}
                            >
                              <Trash2 size={13} />
                              <span>{language === 'vi' ? 'Xóa' : 'Remove'}</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!addrLine.trim() || !addrCity.trim()) return;
                    addSavedAddress({
                      fullName: addrName.trim() || displayName || (language === 'vi' ? 'Khách hàng Maison Solène' : 'Maison Solène Client'),
                      address: addrLine.trim(),
                      city: addrCity.trim(),
                      postal: addrPostal.trim() || '700000',
                    });
                    setAddrName('');
                    setAddrLine('');
                    setAddrCity('');
                    setAddrPostal('');
                    setAddrSavedMsg(
                      language === 'vi'
                        ? 'Đã thêm địa chỉ giao hàng và đồng bộ với trang Thanh Toán.'
                        : 'Shipping address saved and synced to Checkout.'
                    );
                  }}
                  style={{ border: '1px solid var(--ms-border)', padding: '28px', background: '#FFFFFF' }}
                >
                  <h3 className="ms-serif" style={{ fontSize: '22px', marginBottom: '14px' }}>
                    {language === 'vi' ? 'Thêm Địa Chỉ Mới' : 'Add New Address'}
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <input
                      type="text"
                      value={addrName}
                      onChange={(e) => setAddrName(e.target.value)}
                      placeholder={language === 'vi' ? 'Họ và tên người nhận' : 'Recipient Full Name'}
                      aria-label={language === 'vi' ? 'Họ và tên người nhận' : 'Recipient Full Name'}
                      className="ms-input"
                    />
                    <input
                      type="text"
                      value={addrLine}
                      onChange={(e) => setAddrLine(e.target.value)}
                      placeholder={language === 'vi' ? 'Số nhà, tên đường, phường/xã' : 'Street Address'}
                      aria-label={language === 'vi' ? 'Địa chỉ đường' : 'Street Address'}
                      className="ms-input"
                      required
                    />
                    <input
                      type="text"
                      value={addrCity}
                      onChange={(e) => setAddrCity(e.target.value)}
                      placeholder={language === 'vi' ? 'Tỉnh / Thành phố (VD: TP. Hồ Chí Minh)' : 'City'}
                      aria-label={language === 'vi' ? 'Thành phố' : 'City'}
                      className="ms-input"
                      required
                    />
                    <input
                      type="text"
                      value={addrPostal}
                      onChange={(e) => setAddrPostal(e.target.value)}
                      placeholder={language === 'vi' ? 'Mã bưu điện (tùy chọn)' : 'Postal Code (optional)'}
                      aria-label={language === 'vi' ? 'Mã bưu điện' : 'Postal Code'}
                      className="ms-input"
                    />
                    <button type="submit" className="ms-btn-primary">
                      {language === 'vi' ? 'LƯU ĐỊA CHỈ' : 'SAVE ADDRESS'}
                    </button>
                    {addrSavedMsg && (
                      <p role="status" style={{ fontSize: '13px', color: '#14532D', fontWeight: 500 }}>
                        ✓ {addrSavedMsg}
                      </p>
                    )}
                  </div>
                </form>
              </div>
            )}

            {activeTab === 'Payments' && (
              <div style={{ maxWidth: '680px', border: '1px solid var(--ms-border)', padding: '28px', background: '#FFFFFF' }}>
                <h2 className="ms-serif" style={{ fontSize: '26px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CreditCard size={20} strokeWidth={1.5} />
                  <span>{language === 'vi' ? 'Phương Thức Thanh Toán Ưu Tiên' : 'Preferred Payment Methods'}</span>
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '18px' }}>
                  {language === 'vi'
                    ? 'Maison Solène hỗ trợ 5 phương thức thanh toán trực tuyến & COD. Chọn phương thức mặc định để rút gọn bước thanh toán.'
                    : 'Maison Solène supports 5 payment methods. Choose your default option to streamline Checkout.'}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {ACCOUNT_PAYMENT_OPTIONS.map((pm) => {
                    const active = customerProfile.preferredPayment === pm.id;
                    return (
                      <button
                        key={pm.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => updateCustomerProfile({ preferredPayment: pm.id })}
                        style={{
                          textAlign: 'left',
                          padding: '14px 16px',
                          border: `1px solid ${active ? 'var(--ms-navy)' : 'var(--ms-border)'}`,
                          background: active ? '#FAF9F6' : '#FFFFFF',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '12px',
                        }}
                      >
                        <div>
                          <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--ms-navy)' }}>
                            {language === 'vi' ? pm.vi : pm.en}
                          </div>
                          <div style={{ fontSize: '12px', color: 'var(--ms-muted)', marginTop: '2px' }}>
                            {language === 'vi' ? pm.subVi : pm.subEn}
                          </div>
                        </div>
                        {active && (
                          <span style={{ fontSize: '11px', fontWeight: 600, padding: '3px 9px', background: '#DCFCE7', color: '#14532D', whiteSpace: 'nowrap' }}>
                            ✓ {language === 'vi' ? 'Đang chọn' : 'Selected'}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
};
