import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HOME_EDITORIAL, type EditorialSlotData } from '../data/slots';
import { useStore } from '../context/StoreContext';
import { HOME_COPY_VI, trNav, translateProductTitle } from '../i18n/translations';
import { EditorialSlot } from '../components/EmptySlots';

export const HomePage: React.FC = () => {
  const { openOverlay, language } = useStore();
  const [heroPaused, setHeroPaused] = useState(false);
  const darkTrackRef = useRef<HTMLDivElement>(null);
  const worldTrackRef = useRef<HTMLDivElement>(null);

  const isVi = language === 'vi';

  const heroData: EditorialSlotData = isVi
    ? {
        ...HOME_EDITORIAL.hero,
        eyebrow: HOME_COPY_VI.hero.eyebrow,
        title: HOME_COPY_VI.hero.title,
        subtitle: HOME_COPY_VI.hero.subtitle,
        ctas: HOME_EDITORIAL.hero.ctas.map((c) => ({ ...c, label: HOME_COPY_VI.hero.cta })),
      }
    : HOME_EDITORIAL.hero;

  const splitOneData: EditorialSlotData[] = isVi
    ? HOME_EDITORIAL.splitOne.map((item, i) => ({
        ...item,
        eyebrow: HOME_COPY_VI.splitOne[i].eyebrow,
        title: HOME_COPY_VI.splitOne[i].title,
        subtitle: HOME_COPY_VI.splitOne[i].subtitle,
        ctas: item.ctas.map((c) => ({ ...c, label: HOME_COPY_VI.splitOne[i].cta })),
      }))
    : HOME_EDITORIAL.splitOne;

  const splitTwoData: EditorialSlotData[] = isVi
    ? HOME_EDITORIAL.splitTwo.map((item, i) => ({
        ...item,
        eyebrow: HOME_COPY_VI.splitTwo[i].eyebrow,
        title: HOME_COPY_VI.splitTwo[i].title,
        subtitle: HOME_COPY_VI.splitTwo[i].subtitle,
        ctas: item.ctas.map((c, ci) => ({ ...c, label: HOME_COPY_VI.splitTwo[i].ctas[ci] ?? c.label })),
      }))
    : HOME_EDITORIAL.splitTwo;

  const fullBannerData: EditorialSlotData = isVi
    ? {
        ...HOME_EDITORIAL.fullBanner,
        eyebrow: HOME_COPY_VI.fullBanner.eyebrow,
        title: HOME_COPY_VI.fullBanner.title,
        subtitle: HOME_COPY_VI.fullBanner.subtitle,
        ctas: HOME_EDITORIAL.fullBanner.ctas.map((c) => ({ ...c, label: HOME_COPY_VI.fullBanner.cta })),
      }
    : HOME_EDITORIAL.fullBanner;

  const splitThreeData: EditorialSlotData[] = isVi
    ? HOME_EDITORIAL.splitThree.map((item, i) => ({
        ...item,
        eyebrow: HOME_COPY_VI.splitThree[i].eyebrow,
        title: HOME_COPY_VI.splitThree[i].title,
        subtitle: HOME_COPY_VI.splitThree[i].subtitle,
        ctas: item.ctas.map((c, ci) => ({ ...c, label: HOME_COPY_VI.splitThree[i].ctas[ci] ?? c.label })),
      }))
    : HOME_EDITORIAL.splitThree;

  const scrollTrack = (ref: React.RefObject<HTMLDivElement | null>, dir: -1 | 1) => {
    ref.current?.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  return (
    <main>
      {/* SECTION 1 — Full-Bleed Hero Banner */}
      <section className="ms-home-hero" aria-label="Featured Campaign">
        <EditorialSlot data={heroData} minHeight="100%" align="center">
          <button
            type="button"
            className="ms-hero-pause-btn"
            onClick={() => setHeroPaused((p) => !p)}
            aria-label={heroPaused ? 'Play campaign motion' : 'Pause campaign motion'}
          >
            {heroPaused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        </EditorialSlot>
      </section>

      {/* SECTION 2 — 50/50 Split Editorial Block */}
      <section className="ms-split-grid" aria-label="Featured Edits">
        {splitOneData.map((item) => (
          <EditorialSlot
            key={item.id}
            data={item}
            minHeight="clamp(480px, 68vh, 720px)"
            align="left"
            valign="center"
          />
        ))}
      </section>

      {/* SECTION 3 — Full-Bleed Dark Editorial Carousel */}
      <section className="ms-dark-carousel-band" aria-label="Seasonal Highlights">
        <div className="ms-container">
          <div className="ms-carousel-head">
            <div>
              <span className="ms-eyebrow" style={{ color: 'var(--ms-gold-light)' }}>
                {isVi ? HOME_COPY_VI.highlightsEyebrow : 'CURATED BY MAISON SOLÈNE'}
              </span>
              <h2 className="ms-serif" style={{ fontSize: 'clamp(30px, 4vw, 44px)', marginTop: '6px' }}>
                {isVi ? HOME_COPY_VI.highlightsTitle : 'Signature Highlights'}
              </h2>
            </div>
            <div className="ms-carousel-controls">
              <button
                type="button"
                className="ms-carousel-arrow"
                aria-label="Scroll highlights left"
                onClick={() => scrollTrack(darkTrackRef, -1)}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="ms-carousel-arrow"
                aria-label="Scroll highlights right"
                onClick={() => scrollTrack(darkTrackRef, 1)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div ref={darkTrackRef} className="ms-hscroll" style={{ gap: '14px' }}>
            {HOME_EDITORIAL.darkCarousel.map((tile) => (
              <Link
                key={tile.id}
                to={tile.to}
                style={{
                  flex: '0 0 min(72vw, 310px)',
                  scrollSnapAlign: 'start',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <div
                  style={{
                    aspectRatio: '4 / 5',
                    background: '#141c26',
                    border: '1px solid rgba(255,255,255,0.12)',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={tile.image}
                    alt={tile.title}
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                    }}
                  />
                </div>
                <div>
                  <span className="ms-eyebrow" style={{ color: 'var(--ms-gold-light)' }}>
                    {trNav(tile.eyebrow, language)}
                  </span>
                  <p className="ms-serif" style={{ fontSize: '22px', marginTop: '4px' }}>
                    {translateProductTitle(tile.title, language)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — 50/50 Split Editorial Block */}
      <section className="ms-split-grid" aria-label="Gifting Services">
        {splitTwoData.map((item) => (
          <EditorialSlot
            key={item.id}
            data={item}
            minHeight="clamp(480px, 66vh, 680px)"
            align="center"
            onAction={(action) => openOverlay(action)}
          />
        ))}
      </section>

      {/* SECTION 5 — Full-Bleed Editorial Banner */}
      <section style={{ marginTop: '14px' }} aria-label="Maison Solène Home">
        <EditorialSlot data={fullBannerData} minHeight="clamp(480px, 68vh, 680px)" align="center" />
      </section>

      {/* SECTION 6 — 50/50 Split Dual Story Block */}
      <section className="ms-split-grid" aria-label="Atelier Stories">
        {splitThreeData.map((item) => (
          <EditorialSlot
            key={item.id}
            data={item}
            minHeight="clamp(480px, 66vh, 680px)"
            align="left"
            valign="center"
            onAction={(action) => openOverlay(action)}
          />
        ))}
      </section>

      {/* SECTION 7 — Multi-Card Editorial Carousel (The World of Maison Solène) */}
      <section className="ms-world-band" aria-label="The World of Maison Solène">
        <div className="ms-container">
          <div className="ms-carousel-head">
            <div>
              <span className="ms-eyebrow" style={{ color: 'var(--ms-gold-text)' }}>
                {isVi ? HOME_COPY_VI.worldEyebrow : 'DISCOVER THE HOUSE'}
              </span>
              <h2 className="ms-serif" style={{ fontSize: 'clamp(30px, 4vw, 44px)', marginTop: '6px' }}>
                {isVi ? HOME_COPY_VI.worldTitle : 'The World of Maison Solène'}
              </h2>
            </div>
            <div className="ms-carousel-controls">
              <button
                type="button"
                className="ms-carousel-arrow"
                aria-label="Scroll world left"
                onClick={() => scrollTrack(worldTrackRef, -1)}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="ms-carousel-arrow"
                aria-label="Scroll world right"
                onClick={() => scrollTrack(worldTrackRef, 1)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div ref={worldTrackRef} className="ms-hscroll" style={{ gap: '14px' }}>
            {HOME_EDITORIAL.worldCarousel.map((card, idx) => {
              const viCard = HOME_COPY_VI.worldCards[idx];
              return (
                <Link
                  key={card.id}
                  to={card.to}
                  style={{
                    flex: '0 0 min(78vw, 390px)',
                    scrollSnapAlign: 'start',
                    aspectRatio: '16 / 10',
                    position: 'relative',
                    background: '#151d28',
                    color: '#FFFFFF',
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
                    loading="lazy"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 25%',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(10,16,25,0.12) 0%, rgba(10,16,25,0.72) 100%)',
                    }}
                  />
                  <span className="ms-eyebrow" style={{ position: 'relative', zIndex: 1, opacity: 0.9 }}>
                    {isVi && viCard ? viCard.eyebrow : card.eyebrow}
                  </span>
                  <h3
                    className="ms-serif"
                    style={{ position: 'relative', zIndex: 1, fontSize: '30px', marginBlock: '6px 14px' }}
                  >
                    {isVi && viCard ? viCard.title : card.title}
                  </h3>
                  <span
                    className="ms-link-underline"
                    style={{ position: 'relative', zIndex: 1, width: 'fit-content' }}
                  >
                    {isVi && viCard ? viCard.cta : card.cta}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};
