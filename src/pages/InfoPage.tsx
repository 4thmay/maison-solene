import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { BRAND_CRAFTSMANSHIP_ASSETS, INFO_TOPICS } from '../data/brandAssets';
import { useStore } from '../context/StoreContext';
import { trNav } from '../i18n/translations';

export const InfoPage: React.FC = () => {
  const { topic } = useParams<{ topic: string }>();
  const { language } = useStore();
  const data = (topic && INFO_TOPICS[topic]) || INFO_TOPICS.about;

  return (
    <main className="ms-page-offset">
      <div className="ms-container" style={{ maxWidth: '920px', paddingBlock: '48px 72px' }}>
        <span className="ms-eyebrow" style={{ color: 'var(--ms-gold-text)' }}>
          {trNav(data.eyebrow, language)}
        </span>
        <h1 className="ms-serif" style={{ fontSize: 'clamp(34px, 4.5vw, 48px)', marginBlock: '8px 16px' }}>
          {trNav(data.title, language)}
        </h1>
        <p style={{ fontSize: '15px', lineHeight: 1.75, color: 'var(--ms-ink-soft)', marginBottom: '36px' }}>
          {data.intro}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {data.sections.map((sec) => (
            <section key={sec.heading} style={{ borderTop: '1px solid var(--ms-border)', paddingTop: '20px' }}>
              <h2 className="ms-serif" style={{ fontSize: '24px', marginBottom: '8px' }}>
                {sec.heading}
              </h2>
              <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--ms-muted)' }}>{sec.body}</p>
            </section>
          ))}
        </div>

        {data.slug === 'craftsmanship' && (
          <section style={{ marginTop: '44px' }}>
            <h2 className="ms-serif" style={{ fontSize: '28px', marginBottom: '20px' }}>
              {language === 'vi'
                ? 'Ứng Dụng Logo MS Trên Trang Phục & Phụ Kiện'
                : 'Apparel & Accessory Logo Applications'}
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                gap: '16px',
              }}
            >
              {BRAND_CRAFTSMANSHIP_ASSETS.map((item) => (
                <article key={item.id} style={{ border: '1px solid var(--ms-border)' }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover' }}
                  />
                  <div style={{ padding: '14px' }}>
                    <span className="ms-eyebrow" style={{ color: 'var(--ms-gold-text)' }}>
                      {item.category}
                    </span>
                    <h3 className="ms-serif" style={{ fontSize: '19px', marginTop: '4px' }}>
                      {item.title}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <div style={{ marginTop: '40px' }}>
          <Link to="/" className="ms-btn-outline">
            {language === 'vi' ? 'QUAY VỀ TRANG CHỦ' : 'RETURN TO HOMEPAGE'}
          </Link>
        </div>
      </div>
    </main>
  );
};
