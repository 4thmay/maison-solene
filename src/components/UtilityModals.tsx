import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, MessageSquare, Play, Send } from 'lucide-react';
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

export const UtilityModals: React.FC = () => {
  const { activeOverlay, closeOverlay, region, setRegion } = useStore();
  const [chatInput, setChatInput] = useState('');
  const [chatLog, setChatLog] = useState<{ from: 'advisor' | 'guest'; text: string }[]>([
    {
      from: 'advisor',
      text: 'Welcome to Maison Solène Client Services. How may we assist with your wardrobe or boutique visit today?',
    },
  ]);

  const sendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const msg = chatInput.trim();
    setChatLog((prev) => [
      ...prev,
      { from: 'guest', text: msg },
      {
        from: 'advisor',
        text: 'Thank you. This UI preview demonstrates the concierge drawer; live advisor messaging will connect once launched.',
      },
    ]);
    setChatInput('');
  };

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

      {/* Editorial Campaign Film Slot Drawer */}
      <SlideDrawer
        open={activeOverlay === 'film'}
        onClose={closeOverlay}
        title="The Solène Chronicles — Chapter II"
        side="right"
        size="half"
      >
        <div
          style={{
            aspectRatio: '16 / 9',
            background: 'linear-gradient(155deg, #25303f 0%, #0e141d 100%)',
            color: '#FFFFFF',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '14px',
            padding: '24px',
            textAlign: 'center',
            marginBottom: '20px',
          }}
        >
          <BrandLogo variant="monogram" tone="gold" size="md" />
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Play size={20} fill="#FFFFFF" />
          </div>
          <span className="ms-eyebrow" style={{ opacity: 0.7 }}>
            CAMPAIGN FILM SLOT · 16:9 VIDEO READY
          </span>
        </div>
        <p style={{ fontSize: '14px', lineHeight: 1.7, color: 'var(--ms-ink-soft)' }}>
          Reserve this cinema frame for your seasonal campaign film or atelier lookbook reel.
        </p>
      </SlideDrawer>
    </>
  );
};
