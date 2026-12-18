import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronLeft, ChevronRight, Gift, MessageSquare, Pause, Play, RotateCcw, Send } from 'lucide-react';
import { ALL_EMPTY_SLOTS, type ProductSlot } from '../data/slots';
import { useStore } from '../context/StoreContext';
import { SlideDrawer } from './SlideDrawer';
import { BrandLogo } from './BrandLogo';

const REGIONS = [
  'US English',
  'UK English',
  'France · English',
  'Japan · English',
  'International · English',
];

const FILM_CHAPTERS = [
  {
    id: 'ch-1',
    chapter: 'CHAPTER I · 00:00',
    title: 'The Parisian Atelier',
    caption: 'Inside the tailoring workrooms where Italian herringbone wool meets custom champagne silk jacquard.',
    image: '/images/brand/apparel-blazer-label.jpg',
    to: '/discover',
    cta: 'EXPLORE THE ATELIER',
  },
  {
    id: 'ch-2',
    chapter: 'CHAPTER II · 00:42',
    title: 'Antique Brushed Brass',
    caption: 'Every button, belt buckle, and turn-lock clasp is sand-cast and deeply engraved with the intertwined MS crest.',
    image: '/images/brand/apparel-buttons-buckle.jpg',
    to: '/category/women/jackets',
    cta: 'SHOP OUTERWEAR',
  },
  {
    id: 'ch-3',
    chapter: 'CHAPTER III · 01:18',
    title: 'Winter Chalet Cashmere',
    caption: 'Four-ply Scottish cashmere cables designed to transcend seasons and become heirloom wardrobe pillars.',
    image: '/images/products/editorial-couple-knitwear.jpg',
    to: '/category/women/sweaters',
    cta: 'SHOP CABLE SHOP',
  },
  {
    id: 'ch-4',
    chapter: 'CHAPTER IV · 02:05',
    title: 'The Signature Navy Box',
    caption: 'Each gift arrives hand-wrapped in champagne tissue and deep navy foil-stamped presentation packaging.',
    image: '/images/products/hero-signature-gifting.jpg',
    to: '/category/gifts',
    cta: 'EXPLORE GIFTS',
  },
];

type QuizRecipient = 'for-her' | 'for-him' | 'kids' | 'for-home';
type QuizStyle = 'Quiet Luxury' | 'Classic Tailoring' | 'Weekend Resort' | 'Evening';
type QuizBudget = 'under-250' | '250-600' | 'over-600';

export const UtilityModals: React.FC = () => {
  const { activeOverlay, closeOverlay, openQuickShop, region, setRegion } = useStore();
  const [chatInput, setChatInput] = useState('');
  const [chatLog, setChatLog] = useState<{ from: 'advisor' | 'guest'; text: string }[]>([
    {
      from: 'advisor',
      text: 'Welcome to Maison Solène Client Services. How may we assist with sizing, gifting, or boutique appointments today?',
    },
  ]);

  // Film Reel state
  const [chapterIdx, setChapterIdx] = useState(0);
  const [reelPlaying, setReelPlaying] = useState(true);

  useEffect(() => {
    if (activeOverlay !== 'film' || !reelPlaying) return;
    const timer = window.setInterval(() => {
      setChapterIdx((prev) => (prev + 1) % FILM_CHAPTERS.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [activeOverlay, reelPlaying]);

  // Gift Quiz state
  const [quizStep, setQuizStep] = useState<1 | 2 | 3 | 4>(1);
  const [quizRecipient, setQuizRecipient] = useState<QuizRecipient>('for-her');
  const [quizStyle, setQuizStyle] = useState<QuizStyle>('Quiet Luxury');
  const [quizBudget, setQuizBudget] = useState<QuizBudget>('250-600');

  const quizResults = useMemo<ProductSlot[]>(() => {
    const deptFilter = (p: ProductSlot) => {
      if (quizRecipient === 'for-her') return p.department === 'women' || (p.department === 'gifts' && p.subcategory === 'for-her');
      if (quizRecipient === 'for-him') return p.department === 'men' || (p.department === 'gifts' && p.subcategory === 'for-him');
      if (quizRecipient === 'kids') return p.department === 'kids-baby' || (p.department === 'gifts' && p.subcategory === 'kids-gifts');
      return p.department === 'home' || (p.department === 'gifts' && p.subcategory === 'for-home');
    };
    const budgetFilter = (p: ProductSlot) => {
      if (quizBudget === 'under-250') return p.price <= 250;
      if (quizBudget === '250-600') return p.price > 250 && p.price <= 600;
      return p.price > 600;
    };

    const pool = ALL_EMPTY_SLOTS.filter(deptFilter);
    const exact = pool.filter((p) => p.styleTag === quizStyle && budgetFilter(p));
    if (exact.length >= 4) return exact.slice(0, 4);
    const byBudget = pool.filter(budgetFilter);
    const combined = Array.from(new Map([...exact, ...byBudget, ...pool].map((item) => [item.id, item])).values());
    return combined.slice(0, 4);
  }, [quizRecipient, quizStyle, quizBudget]);

  const resetQuiz = () => {
    setQuizStep(1);
    setQuizRecipient('for-her');
    setQuizStyle('Quiet Luxury');
    setQuizBudget('250-600');
  };

  const sendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const msg = chatInput.trim();
    setChatLog((prev) => [
      ...prev,
      { from: 'guest', text: msg },
      {
        from: 'advisor',
        text: 'Thank you for reaching out. A Maison Solène Client Advisor has noted your inquiry and can arrange complimentary gift boxing or a private boutique styling appointment.',
      },
    ]);
    setChatInput('');
  };

  const activeChapter = FILM_CHAPTERS[chapterIdx];

  return (
    <>
      {/* Promo Details Drawer */}
      <SlideDrawer
        open={activeOverlay === 'promo-details'}
        onClose={closeOverlay}
        title="Complimentary Delivery & Gifting"
        side="right"
        size="md"
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--ms-ink-soft)' }}>
            All Maison Solène orders include complimentary standard delivery and optional signature
            navy gift-box presentation finished with our champagne-gold MS monogram and grosgrain
            ribbon.
          </p>
          <img
            src="/images/brand/accessory-scarf-giftbox.jpg"
            alt="Maison Solène signature gift box"
            style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }}
          />
          <Link to="/category/gifts" onClick={closeOverlay} className="ms-btn-primary ms-btn-full">
            EXPLORE THE GIFT GUIDE
          </Link>
        </div>
      </SlideDrawer>

      {/* Region & Language Selector */}
      <SlideDrawer
        open={activeOverlay === 'region'}
        onClose={closeOverlay}
        title="Region & Language"
        side="right"
        size="md"
      >
        <p style={{ fontSize: '13px', color: 'var(--ms-muted)', marginBottom: '20px' }}>
          Select your preferred storefront shipping region. Primary display language is currently set
          to English.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {REGIONS.map((item) => {
            const active = region === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setRegion(item);
                  closeOverlay();
                }}
                style={{
                  minHeight: '50px',
                  paddingInline: '16px',
                  border: `1px solid ${active ? 'var(--ms-navy)' : 'var(--ms-border)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontWeight: active ? 600 : 400,
                }}
              >
                <span>{item}</span>
                {active && <Check size={16} strokeWidth={1.8} />}
              </button>
            );
          })}
        </div>
      </SlideDrawer>

      {/* Live Chat Concierge Drawer */}
      <SlideDrawer
        open={activeOverlay === 'live-chat'}
        onClose={closeOverlay}
        title="Maison Solène Concierge"
        side="right"
        size="md"
        footer={
          <form onSubmit={sendChat} style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Write a message to our advisor..."
              className="ms-input"
            />
            <button type="submit" className="ms-btn-primary" aria-label="Send message">
              <Send size={15} />
            </button>
          </form>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 14px',
              background: 'var(--ms-surface)',
              fontSize: '12px',
              color: 'var(--ms-muted)',
            }}
          >
            <MessageSquare size={16} />
            <span>Client Advisors Online · Average reply under 2 minutes</span>
          </div>

          {chatLog.map((entry, idx) => (
            <div
              key={idx}
              style={{
                alignSelf: entry.from === 'guest' ? 'flex-end' : 'flex-start',
                maxWidth: '85%',
                padding: '12px 14px',
                background: entry.from === 'guest' ? 'var(--ms-navy)' : 'var(--ms-surface)',
                color: entry.from === 'guest' ? 'var(--ms-canvas)' : 'var(--ms-ink)',
                fontSize: '13px',
                lineHeight: 1.5,
              }}
            >
              {entry.text}
            </div>
          ))}
        </div>
      </SlideDrawer>

      {/* Interactive 3-Step Gift Quiz Drawer */}
      <SlideDrawer
        open={activeOverlay === 'gift-quiz'}
        onClose={closeOverlay}
        title="Maison Solène Gift Quiz"
        side="right"
        size="half"
        footer={
          quizStep === 4 ? (
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="button" className="ms-btn-outline" onClick={resetQuiz}>
                <RotateCcw size={14} />
                <span>START OVER</span>
              </button>
              <Link to="/category/gifts" onClick={closeOverlay} className="ms-btn-primary ms-btn-full">
                SHOP ALL GIFTS
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="ms-eyebrow" style={{ color: 'var(--ms-muted)' }}>
                STEP {quizStep} OF 3
              </span>
              {quizStep > 1 && (
                <button
                  type="button"
                  className="ms-link-underline"
                  onClick={() => setQuizStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : 1))}
                >
                  BACK
                </button>
              )}
            </div>
          )
        }
      >
        {quizStep === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--ms-gold-text)' }}>
              <Gift size={16} />
              <span className="ms-eyebrow">PERSONALIZED GIFT FINDER</span>
            </div>
            <h3 className="ms-serif" style={{ fontSize: '28px', color: 'var(--ms-navy)' }}>
              Who are you shopping for?
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--ms-muted)', lineHeight: 1.6 }}>
              Answer three brief questions and our atelier will curate four tailored gifts presented
              in our signature navy box.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '8px' }}>
              {(
                [
                  { id: 'for-her', label: 'For Her', desc: 'Cashmere, silk & leather' },
                  { id: 'for-him', label: 'For Him', desc: 'Tailoring, knits & watches' },
                  { id: 'kids', label: 'Kids & Baby', desc: 'Heirloom knits & keepsakes' },
                  { id: 'for-home', label: 'For Home', desc: 'Throws, candles & table' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setQuizRecipient(opt.id);
                    setQuizStep(2);
                  }}
                  style={{
                    textAlign: 'left',
                    padding: '18px 16px',
                    border: `1px solid ${quizRecipient === opt.id ? 'var(--ms-navy)' : 'var(--ms-border)'}`,
                    background: 'var(--ms-canvas)',
                  }}
                >
                  <p className="ms-serif" style={{ fontSize: '20px', color: 'var(--ms-navy)' }}>
                    {opt.label}
                  </p>
                  <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginTop: '4px' }}>
                    {opt.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {quizStep === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span className="ms-eyebrow" style={{ color: 'var(--ms-gold-text)' }}>
              AESTHETIC DIRECTION
            </span>
            <h3 className="ms-serif" style={{ fontSize: '28px', color: 'var(--ms-navy)' }}>
              Which style best reflects them?
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '6px' }}>
              {(
                [
                  { id: 'Quiet Luxury', desc: 'Pure cashmere, neutral stone tones & subtle MS embroidery' },
                  { id: 'Classic Tailoring', desc: 'Crisp gabardine, structured blazers & engraved brass' },
                  { id: 'Weekend Resort', desc: 'Effortless polos, quilted layers & supple suede loafers' },
                  { id: 'Evening', desc: 'Silk crepe, fine timepieces & formal velvet presentation' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setQuizStyle(opt.id);
                    setQuizStep(3);
                  }}
                  style={{
                    textAlign: 'left',
                    padding: '16px 18px',
                    border: `1px solid ${quizStyle === opt.id ? 'var(--ms-navy)' : 'var(--ms-border)'}`,
                  }}
                >
                  <p className="ms-serif" style={{ fontSize: '20px', color: 'var(--ms-navy)' }}>
                    {opt.id}
                  </p>
                  <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginTop: '4px' }}>
                    {opt.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {quizStep === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span className="ms-eyebrow" style={{ color: 'var(--ms-gold-text)' }}>
              GIFT TIER
            </span>
            <h3 className="ms-serif" style={{ fontSize: '28px', color: 'var(--ms-navy)' }}>
              Select your preferred price range
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '6px' }}>
              {(
                [
                  { id: 'under-250', label: 'Thoughtful Gestures · Under $250' },
                  { id: '250-600', label: 'Signature Classics · $250 – $600' },
                  { id: 'over-600', label: 'Heirloom Statements · Over $600' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setQuizBudget(opt.id);
                    setQuizStep(4);
                  }}
                  style={{
                    textAlign: 'left',
                    padding: '18px',
                    border: `1px solid ${quizBudget === opt.id ? 'var(--ms-navy)' : 'var(--ms-border)'}`,
                    fontSize: '15px',
                    color: 'var(--ms-navy)',
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {quizStep === 4 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div>
              <span className="ms-eyebrow" style={{ color: 'var(--ms-gold-text)' }}>
                CURATED RECOMMENDATIONS
              </span>
              <h3 className="ms-serif" style={{ fontSize: '28px', color: 'var(--ms-navy)', marginTop: '4px' }}>
                Selected For Your List
              </h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {quizResults.map((item) => (
                <div
                  key={item.id}
                  style={{
                    border: '1px solid var(--ms-border)',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <Link to={`/product/${item.id}`} onClick={closeOverlay} style={{ aspectRatio: '4 / 5', overflow: 'hidden', display: 'block' }}>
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
                  <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
                    <Link
                      to={`/product/${item.id}`}
                      onClick={closeOverlay}
                      className="ms-serif"
                      style={{ fontSize: '16px', color: 'var(--ms-navy)', lineHeight: 1.25 }}
                    >
                      {item.title}
                    </Link>
                    <span style={{ fontSize: '12px', color: 'var(--ms-muted)' }}>{item.priceDisplay}</span>
                    <button
                      type="button"
                      className="ms-btn-outline ms-btn-full"
                      style={{ minHeight: '36px', marginTop: 'auto', fontSize: '10px' }}
                      onClick={() => openQuickShop(item.id)}
                    >
                      QUICK SHOP
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </SlideDrawer>

      {/* Editorial Campaign Storyboard Film Reel Drawer */}
      <SlideDrawer
        open={activeOverlay === 'film'}
        onClose={closeOverlay}
        title="The Solène Chronicles — Campaign Reel"
        side="right"
        size="half"
      >
        <div
          style={{
            position: 'relative',
            aspectRatio: '16 / 10',
            background: '#0e141d',
            color: '#FFFFFF',
            overflow: 'hidden',
            marginBottom: '20px',
          }}
        >
          <img
            src={activeChapter.image}
            alt={activeChapter.title}
            style={{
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
              background: 'linear-gradient(180deg, rgba(10,16,25,0.22) 0%, rgba(10,16,25,0.78) 100%)',
            }}
          />

          <div
            style={{
              position: 'absolute',
              top: '16px',
              left: '16px',
              right: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <BrandLogo variant="monogram" tone="gold" size="sm" />
            <div style={{ display: 'inline-flex', gap: '8px' }}>
              <button
                type="button"
                aria-label="Previous chapter"
                onClick={() =>
                  setChapterIdx((prev) => (prev - 1 + FILM_CHAPTERS.length) % FILM_CHAPTERS.length)
                }
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '999px',
                  background: 'rgba(14,20,29,0.65)',
                  border: '1px solid rgba(255,255,255,0.35)',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                aria-label={reelPlaying ? 'Pause campaign reel' : 'Play campaign reel'}
                onClick={() => setReelPlaying((p) => !p)}
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '999px',
                  background: 'rgba(14,20,29,0.65)',
                  border: '1px solid rgba(255,255,255,0.35)',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {reelPlaying ? <Pause size={14} /> : <Play size={14} fill="#FFFFFF" />}
              </button>
              <button
                type="button"
                aria-label="Next chapter"
                onClick={() => setChapterIdx((prev) => (prev + 1) % FILM_CHAPTERS.length)}
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '999px',
                  background: 'rgba(14,20,29,0.65)',
                  border: '1px solid rgba(255,255,255,0.35)',
                  color: '#FFFFFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div style={{ position: 'absolute', left: '20px', right: '20px', bottom: '18px' }}>
            <span className="ms-eyebrow" style={{ color: 'var(--ms-gold-light)' }}>
              {activeChapter.chapter}
            </span>
            <h3 className="ms-serif" style={{ fontSize: '28px', marginTop: '4px' }}>
              {activeChapter.title}
            </h3>
          </div>
        </div>

        <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--ms-ink-soft)', marginBottom: '20px' }}>
          {activeChapter.caption}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '24px' }}>
          {FILM_CHAPTERS.map((ch, idx) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setChapterIdx(idx)}
              style={{
                padding: '10px 8px',
                border: `1px solid ${idx === chapterIdx ? 'var(--ms-navy)' : 'var(--ms-border)'}`,
                background: idx === chapterIdx ? 'var(--ms-surface)' : 'transparent',
                textAlign: 'left',
              }}
            >
              <span className="ms-eyebrow" style={{ display: 'block', color: 'var(--ms-muted)', fontSize: '9px' }}>
                0{idx + 1}
              </span>
              <span style={{ fontSize: '11px', fontWeight: idx === chapterIdx ? 600 : 400, color: 'var(--ms-navy)' }}>
                {ch.title}
              </span>
            </button>
          ))}
        </div>

        <Link to={activeChapter.to} onClick={closeOverlay} className="ms-btn-primary ms-btn-full">
          {activeChapter.cta}
        </Link>
      </SlideDrawer>
    </>
  );
};
