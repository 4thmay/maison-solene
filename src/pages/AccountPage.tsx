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

const ACCOUNT_TAB_VI: Record<AccountTab, string> = {
  Overview: 'Tổng Quan',
  Wishlist: 'Yêu Thích',
  'Orders/Returns': 'Đơn Hàng & Đổi Trả',
  'MS Wardrobe': 'Tủ Đồ MS',
  Profile: 'Hồ Sơ',
  Addresses: 'Địa Chỉ',
  Payments: 'Thanh Toán',
};

export const AccountPage: React.FC = () => {
  const { accountMode, setAccountMode, wishlistIds, language } = useStore();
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
                  {language === 'vi' ? 'Chào mừng trở lại, Quý khách' : 'Welcome back, Guest'}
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
                      padding: '44px 24px',
                      textAlign: 'center',
                      background: 'var(--ms-canvas)',
                    }}
                  >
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
                      {language === 'vi' ? '0% HOÀN TẤT' : '0% COMPLETE'}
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
                        },
                        {
                          label: language === 'vi' ? 'THÊM ĐỊA CHỈ GIAO HÀNG' : 'ADD ADDRESS',
                          tab: 'Addresses' as AccountTab,
                        },
                        {
                          label: language === 'vi' ? 'THÊM PHONG CÁCH CÁ NHÂN' : 'ADD MY STYLE',
                          tab: 'MS Wardrobe' as AccountTab,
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
              <div style={{ border: '1px solid var(--ms-border)', padding: '36px 24px', textAlign: 'center' }}>
                <Package size={26} strokeWidth={1.4} style={{ marginInline: 'auto', marginBottom: '10px' }} />
                <h2 className="ms-serif" style={{ fontSize: '26px', marginBottom: '8px' }}>
                  {language === 'vi' ? 'Đơn Hàng & Đổi Trả' : 'Orders & Returns'}
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--ms-muted)' }}>
                  {language === 'vi'
                    ? 'Các đơn hàng đã hoàn tất và phiếu đổi trả miễn phí Maison Solène sẽ hiển thị tại đây.'
                    : 'Your completed Maison Solène orders and complimentary return labels will appear here.'}
                </p>
              </div>
            )}

            {activeTab === 'MS Wardrobe' && (
              <div style={{ border: '1px solid var(--ms-border)', padding: '36px 24px' }}>
                <h2 className="ms-serif" style={{ fontSize: '26px', marginBottom: '10px' }}>
                  {language === 'vi' ? 'Lưu Trữ Tủ Đồ MS' : 'MS Wardrobe Archive'}
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '20px' }}>
                  {language === 'vi'
                    ? 'Gợi ý phối đồ số hóa được tuyển chọn dựa trên phom dáng yêu thích của bạn.'
                    : 'Curated digital wardrobe pairing recommendations based on your preferred silhouettes.'}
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
                  <span>{language === 'vi' ? 'Hồ Sơ Cá Nhân' : 'Personal Profile'}</span>
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <input type="text" placeholder={language === 'vi' ? 'Tên' : 'First Name'} className="ms-input" />
                  <input type="text" placeholder={language === 'vi' ? 'Họ' : 'Last Name'} className="ms-input" />
                  <input type="email" placeholder={language === 'vi' ? 'Địa Chỉ Email' : 'Email Address'} className="ms-input" />
                  <button type="button" className="ms-btn-primary">
                    {language === 'vi' ? 'LƯU HỒ SƠ' : 'SAVE PROFILE'}
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'Addresses' && (
              <div style={{ maxWidth: '540px', border: '1px solid var(--ms-border)', padding: '28px' }}>
                <h2 className="ms-serif" style={{ fontSize: '26px', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <MapPin size={20} strokeWidth={1.5} />
                  <span>{language === 'vi' ? 'Địa Chỉ Đã Lưu' : 'Saved Addresses'}</span>
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '16px' }}>
                  {language === 'vi' ? 'Chưa có địa chỉ giao hàng nào được lưu.' : 'No shipping addresses saved yet.'}
                </p>
                <Link to="/checkout" className="ms-btn-outline">
                  {language === 'vi' ? 'THÊM ĐỊA CHỈ KHI THANH TOÁN' : 'ADD ADDRESS AT CHECKOUT'}
                </Link>
              </div>
            )}

            {activeTab === 'Payments' && (
              <div style={{ maxWidth: '540px', border: '1px solid var(--ms-border)', padding: '28px' }}>
                <h2 className="ms-serif" style={{ fontSize: '26px', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CreditCard size={20} strokeWidth={1.5} />
                  <span>{language === 'vi' ? 'Phương Thức Thanh Toán' : 'Payment Methods'}</span>
                </h2>
                <p style={{ fontSize: '13px', color: 'var(--ms-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ShieldCheck size={16} />
                  <span>
                    {language === 'vi'
                      ? 'Lưu trữ thanh toán mã hóa sẽ tự động kết nối khi kích hoạt hệ thống thanh toán thực tế.'
                      : 'Encrypted payment storage will connect when e-commerce backend is active.'}
                  </span>
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
};
