import React, { useRef, useState } from 'react';
import { Calendar, Check, ChevronLeft, ChevronRight, MapPin, Navigation } from 'lucide-react';
import { BOUTIQUE_LOCATIONS } from '../data/brandAssets';
import { getSlotsByDepartment } from '../data/slots';
import { useStore } from '../context/StoreContext';
import { UI_TEXT } from '../i18n/translations';
import { ProductSlotCard } from '../components/EmptySlots';

const COUNTRIES = ['All Countries', 'United States', 'France', 'United Kingdom', 'Japan'];
const COUNTRY_VI: Record<string, string> = {
  'All Countries': 'Tất Cả Quốc Gia',
  'United States': 'Hoa Kỳ',
  France: 'Pháp',
  'United Kingdom': 'Vương Quốc Anh',
  Japan: 'Nhật Bản',
};

export const StoresPage: React.FC = () => {
  const { language, bookAppointment } = useStore();
  const t = UI_TEXT[language];
  const [cityQuery, setCityQuery] = useState('');
  const [radius, setRadius] = useState('30 Miles');
  const [country, setCountry] = useState('All Countries');
  const [results, setResults] = useState(BOUTIQUE_LOCATIONS);
  const [aptName, setAptName] = useState('');
  const [aptBoutique, setAptBoutique] = useState(BOUTIQUE_LOCATIONS[0]?.name ?? 'Paris — Rue Saint-Honoré');
  const [aptDate, setAptDate] = useState('2026-12-26 · 14:00');
  const [aptService, setAptService] = useState('Private Tailoring & Styling');
  const [aptFeedback, setAptFeedback] = useState('');
  const bookingSectionRef = useRef<HTMLElement>(null);

  const recommended = getSlotsByDepartment('men').slice(0, 4);

  const handleUsSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = cityQuery.trim().toLowerCase();
    if (!q) {
      setResults(BOUTIQUE_LOCATIONS.filter((b) => b.region === 'US'));
      return;
    }
    const matched = BOUTIQUE_LOCATIONS.filter(
      (b) =>
        b.city.toLowerCase().includes(q) ||
        b.name.toLowerCase().includes(q) ||
        b.address.toLowerCase().includes(q)
    );
    setResults(matched.length > 0 ? matched : BOUTIQUE_LOCATIONS);
  };

  const handleIntlSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (country === 'All Countries') {
      setResults(BOUTIQUE_LOCATIONS);
      return;
    }
    setResults(BOUTIQUE_LOCATIONS.filter((b) => b.country === country));
  };

  return (
    <main className="ms-page-offset">
      <div className="ms-container" style={{ paddingBlock: '44px 64px' }}>
        {/* Centered Store Finder Form */}
        <section style={{ maxWidth: '760px', marginInline: 'auto', marginBottom: '56px' }}>
          <h1
            className="ms-label"
            style={{ fontSize: '20px', letterSpacing: '0.12em', fontWeight: 500, marginBottom: '8px' }}
          >
            {language === 'vi' ? 'TÌM CỬA HÀNG GẦN BẠN' : 'FIND A STORE NEAR YOU'}
          </h1>
          <button
            type="button"
            onClick={() => setResults(BOUTIQUE_LOCATIONS)}
            style={{ fontSize: '12px', textDecoration: 'underline', marginBottom: '20px' }}
          >
            {language === 'vi' ? 'Xem Tất Cả Cửa Hàng' : 'View All Stores'}
          </button>

          {/* Search Within US */}
          <p className="ms-eyebrow" style={{ marginBottom: '10px', color: 'var(--ms-navy)' }}>
            {language === 'vi' ? 'TÌM THEO THÀNH PHỐ HOẶC KHU VỰC' : 'SEARCH WITHIN THE US'}
          </p>
          <form
            onSubmit={handleUsSearch}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '12px',
              marginBottom: '28px',
            }}
          >
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                value={cityQuery}
                onChange={(e) => setCityQuery(e.target.value)}
                placeholder={language === 'vi' ? 'THÀNH PHỐ, KHU VỰC HOẶC MÃ BƯU CHÍNH' : 'CITY, STATE, OR ZIP'}
                aria-label="City, state, or zip"
                className="ms-input"
                style={{ paddingRight: '38px' }}
              />
              <Navigation
                size={15}
                style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--ms-navy)' }}
              />
            </div>

            <select
              value={radius}
              onChange={(e) => setRadius(e.target.value)}
              aria-label="Search radius"
              className="ms-select"
            >
              <option value="15 Miles">{language === 'vi' ? '25 km' : '15 Miles'}</option>
              <option value="30 Miles">{language === 'vi' ? '50 km' : '30 Miles'}</option>
              <option value="50 Miles">{language === 'vi' ? '80 km' : '50 Miles'}</option>
              <option value="100 Miles">{language === 'vi' ? '160 km' : '100 Miles'}</option>
            </select>

            <button type="submit" className="ms-btn-primary">
              {language === 'vi' ? 'TÌM KIẾM' : 'SEARCH'}
            </button>
          </form>

          {/* OR Divider */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              marginBlock: '24px',
              color: 'var(--ms-muted)',
              fontSize: '11px',
              letterSpacing: '0.14em',
            }}
          >
            <span style={{ flex: 1, height: '1px', background: 'var(--ms-border)' }} />
            <span>{language === 'vi' ? 'HOẶC' : 'OR'}</span>
            <span style={{ flex: 1, height: '1px', background: 'var(--ms-border)' }} />
          </div>

          {/* Search Internationally */}
          <p className="ms-eyebrow" style={{ marginBottom: '10px', color: 'var(--ms-navy)' }}>
            {language === 'vi' ? 'TÌM CỬA HÀNG QUỐC TẾ' : 'SEARCH INTERNATIONALLY'}
          </p>
          <form
            onSubmit={handleIntlSearch}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '12px',
            }}
          >
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              aria-label="Select a country"
              className="ms-select"
            >
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {language === 'vi' ? COUNTRY_VI[c] ?? c : c}
                </option>
              ))}
            </select>
            <button type="submit" className="ms-btn-primary">
              {language === 'vi' ? 'TÌM KIẾM' : 'SEARCH'}
            </button>
          </form>
        </section>

        {/* Boutique Results */}
        <section style={{ marginBottom: '64px' }}>
          <h2 className="ms-serif" style={{ fontSize: '28px', marginBottom: '20px' }}>
            {language === 'vi'
              ? `Hệ Thống Cửa Hàng Maison Solène (${results.length})`
              : `Maison Solène Boutiques (${results.length})`}
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
              gap: '16px',
            }}
          >
            {results.map((b) => (
              <article key={b.id} style={{ border: '1px solid var(--ms-border)', padding: '22px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--ms-gold-text)', marginBottom: '6px' }}>
                  <MapPin size={14} />
                  <span className="ms-eyebrow">{b.country}</span>
                </div>
                <h3 className="ms-serif" style={{ fontSize: '22px', marginBottom: '6px' }}>
                  {b.name}
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--ms-ink-soft)' }}>{b.address}</p>
                <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginTop: '6px' }}>{b.hours}</p>
                <p style={{ fontSize: '12px', marginTop: '6px' }}>{b.phone}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '14px' }}>
                  {b.services.map((srv) => (
                    <span
                      key={srv}
                      style={{
                        fontSize: '10px',
                        padding: '4px 10px',
                        background: 'var(--ms-surface)',
                        color: 'var(--ms-navy)',
                      }}
                    >
                      {srv}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  className="ms-btn-outline ms-btn-full"
                  style={{ marginTop: '16px', minHeight: '38px', fontSize: '11px' }}
                  onClick={() => {
                    setAptBoutique(b.name);
                    setAptFeedback('');
                    bookingSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                >
                  {language === 'vi' ? 'ĐẶT LỊCH HẸN TẠI ĐÂY' : 'BOOK APPOINTMENT HERE'}
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* Private Boutique Appointment Booking -> synced to SQLite & Admin CRM */}
        <section
          ref={bookingSectionRef}
          style={{
            background: 'var(--ms-surface)',
            border: '1px solid var(--ms-border)',
            padding: '32px 28px',
            marginBottom: '64px',
            maxWidth: '820px',
            marginInline: 'auto',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--ms-gold-text)', marginBottom: '6px' }}>
            <Calendar size={15} />
            <span className="ms-eyebrow">
              {language === 'vi' ? 'DỊCH VỤ PHÒNG THỬ ĐỒ RIÊNG TƯ' : 'PRIVATE SALON CONCIERGE'}
            </span>
          </div>
          <h2 className="ms-serif" style={{ fontSize: '28px', marginBottom: '8px' }}>
            {language === 'vi' ? 'Đặt Lịch Hẹn Thử Đồ Boutique' : 'Book a Private Boutique Appointment'}
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '20px' }}>
            {language === 'vi'
              ? 'Yêu cầu đặt lịch được đồng bộ trực tiếp tới bộ phận CSKH & Quản trị Maison Solène để xác nhận.'
              : 'Appointment requests sync directly to Maison Solène Boutique Operations for priority confirmation.'}
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!aptName.trim()) return;
              const serviceMap: Record<string, string> = {
                'Private Tailoring & Styling': 'Thử đồ May Đo & Tư vấn phối đồ riêng tư',
                'Black-Tie Tuxedo Consultation': 'Tư vấn đo vest Tuxedo dạ tiệc',
                'Corporate Gift Box Curation': 'Chọn bộ hộp quà doanh nghiệp ép kim MS',
              };
              bookAppointment({
                customerName: aptName.trim(),
                boutique: aptBoutique,
                date: aptDate,
                serviceEn: aptService,
                serviceVi: serviceMap[aptService] ?? aptService,
              });
              setAptName('');
              setAptFeedback(
                language === 'vi'
                  ? `Đã ghi nhận lịch hẹn tại ${aptBoutique} (${aptDate}). Chuyên viên CSKH sẽ xác nhận ngay!`
                  : `Appointment booked at ${aptBoutique} (${aptDate}). Our Client Advisor will confirm shortly.`
              );
            }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}
          >
            <input
              type="text"
              value={aptName}
              onChange={(e) => setAptName(e.target.value)}
              placeholder={language === 'vi' ? 'Họ và tên khách hàng' : 'Full name'}
              aria-label="Appointment customer name"
              className="ms-input"
              style={{ background: '#FFFFFF' }}
              required
            />
            <select
              value={aptBoutique}
              onChange={(e) => setAptBoutique(e.target.value)}
              aria-label="Appointment boutique"
              className="ms-select"
              style={{ background: '#FFFFFF' }}
            >
              {BOUTIQUE_LOCATIONS.map((b) => (
                <option key={b.id} value={b.name}>
                  {b.name}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={aptDate}
              onChange={(e) => setAptDate(e.target.value)}
              placeholder="2026-12-26 · 14:00"
              aria-label="Appointment date and time"
              className="ms-input"
              style={{ background: '#FFFFFF' }}
              required
            />
            <select
              value={aptService}
              onChange={(e) => setAptService(e.target.value)}
              aria-label="Appointment service"
              className="ms-select"
              style={{ background: '#FFFFFF' }}
            >
              <option value="Private Tailoring & Styling">
                {language === 'vi' ? 'Thử đồ May Đo & Phối Đồ Riêng' : 'Private Tailoring & Styling'}
              </option>
              <option value="Black-Tie Tuxedo Consultation">
                {language === 'vi' ? 'Tư Vấn Vest Tuxedo Dạ Tiệc' : 'Black-Tie Tuxedo Consultation'}
              </option>
              <option value="Corporate Gift Box Curation">
                {language === 'vi' ? 'Quà Tặng Doanh Nghiệp Hộp Navy' : 'Corporate Gift Box Curation'}
              </option>
            </select>
            <div style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', marginTop: '4px' }}>
              <button type="submit" className="ms-btn-primary">
                {language === 'vi' ? 'XÁC NHẬN ĐẶT LỊCH HẸN' : 'CONFIRM APPOINTMENT'}
              </button>
              {aptFeedback && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12.5px', color: 'var(--ms-success)', fontWeight: 500 }}>
                  <Check size={14} /> {aptFeedback}
                </span>
              )}
            </div>
          </form>
        </section>

        {/* You May Also Like 4-Column Carousel */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
            <h2 className="ms-serif" style={{ fontSize: '30px' }}>
              {t.youMayAlsoLike}
            </h2>
            <div style={{ display: 'inline-flex', border: '1px solid var(--ms-border)', borderRadius: '4px' }}>
              <span style={{ padding: '6px 10px', borderRight: '1px solid var(--ms-border)' }}>
                <ChevronLeft size={14} />
              </span>
              <span style={{ padding: '6px 10px' }}>
                <ChevronRight size={14} />
              </span>
            </div>
          </div>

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
        </section>
      </div>
    </main>
  );
};
