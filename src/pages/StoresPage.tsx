import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Navigation } from 'lucide-react';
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
  const { language } = useStore();
  const t = UI_TEXT[language];
  const [cityQuery, setCityQuery] = useState('');
  const [radius, setRadius] = useState('30 Miles');
  const [country, setCountry] = useState('All Countries');
  const [results, setResults] = useState(BOUTIQUE_LOCATIONS);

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
              </article>
            ))}
          </div>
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
