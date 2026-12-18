import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HOME_EDITORIAL } from '../data/slots';
import { useStore } from '../context/StoreContext';
import { EditorialSlot } from '../components/EmptySlots';

export const HomePage: React.FC = () => {
  const { openOverlay } = useStore();
  const [heroPaused, setHeroPaused] = useState(false);
  const darkTrackRef = useRef<HTMLDivElement>(null);
  const worldTrackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (ref: React.RefObject<HTMLDivElement | null>, dir: -1 | 1) => {
    ref.current?.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  return (
    <main>
      {/* SECTION 1 — Full-Bleed Hero Banner */}
      <section className="ms-home-hero" aria-label="Featured Campaign">
        <EditorialSlot data={HOME_EDITORIAL.hero} minHeight="100%" align="center">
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

      {/* SECTION 2 — 50/50 Split Editorial Block (Our Favorites & Cable Shop — centered-left overlay) */}
      <section className="ms-split-grid" aria-label="Featured Edits">
        {HOME_EDITORIAL.splitOne.map((item) => (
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
                CURATED BY MAISON SOLÈNE
              </span>
              <h2 className="ms-serif" style={{ fontSize: 'clamp(30px, 4vw, 44px)', marginTop: '6px' }}>
                Signature Highlights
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
                    {tile.eyebrow}
                  </span>
                  <p className="ms-serif" style={{ fontSize: '22px', marginTop: '4px' }}>
                    {tile.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — 50/50 Split Editorial Block */}
      <section className="ms-split-grid" aria-label="Gifting Services">
        {HOME_EDITORIAL.splitTwo.map((item) => (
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
        <EditorialSlot data={HOME_EDITORIAL.fullBanner} minHeight="clamp(480px, 68vh, 680px)" align="center" />
      </section>

      {/* SECTION 6 — 50/50 Split Dual Story Block (Polo & Crest Shop / The Solène Chronicles) */}
      <section className="ms-split-grid" aria-label="Atelier Stories">
        {HOME_EDITORIAL.splitThree.map((item) => (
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
                DISCOVER THE HOUSE
              </span>
              <h2 className="ms-serif" style={{ fontSize: 'clamp(30px, 4vw, 44px)', marginTop: '6px' }}>
                The World of Maison Solène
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
            {HOME_EDITORIAL.worldCarousel.map((card) => (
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
                  {card.eyebrow}
                </span>
                <h3
                  className="ms-serif"
                  style={{ position: 'relative', zIndex: 1, fontSize: '30px', marginBlock: '6px 14px' }}
                >
                  {card.title}
                </h3>
                <span
                  className="ms-link-underline"
                  style={{ position: 'relative', zIndex: 1, width: 'fit-content' }}
                >
                  {card.cta}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
