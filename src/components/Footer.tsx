import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus } from 'lucide-react';
import { FOOTER_COLUMNS, LEGAL_LINKS } from '../data/navigation';
import { useStore } from '../context/StoreContext';
import { UI_TEXT, trNav } from '../i18n/translations';

const SOCIAL_LINKS: { id: string; label: string; svg: React.ReactNode }[] = [
  {
    id: 'ig',
    label: 'Instagram',
    svg: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'fb',
    label: 'Facebook',
    svg: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v6h3v-6h3l1-3h-4v-2c0-.6.4-1 1-1z" />
      </svg>
    ),
  },
  {
    id: 'yt',
    label: 'YouTube',
    svg: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8L15.4 12 10 15.2z" />
      </svg>
    ),
  },
  {
    id: 'x',
    label: 'X',
    svg: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.3 3H21l-6.4 7.3L22 21h-5.8l-4.6-6-5.2 6H3.7l6.8-7.8L2.5 3h5.9l4.1 5.5L18.3 3zm-1 16.2h1.6L7.3 4.7H5.6l11.7 14.5z" />
      </svg>
    ),
  },
  {
    id: 'pt',
    label: 'Pinterest',
    svg: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.2 3C7.1 3 4.5 6.4 4.5 9.8c0 1.9.9 3.6 2.5 4.2.2.1.4 0 .5-.3l.3-1.2c.1-.2 0-.4-.1-.6-.5-.6-.8-1.4-.8-2.3 0-2.5 1.9-4.7 4.9-4.7 2.7 0 4.3 1.7 4.3 4 0 2.9-1.4 5.2-3.4 5.2-1.1 0-1.9-.9-1.7-2 .3-1.3.9-2.8.9-3.7 0-.9-.5-1.6-1.4-1.6-1.1 0-2 1.2-2 2.7 0 1 .3 1.7.3 1.7L7.5 17c-.4 1.6-.1 3.7 0 3.9 0 .1.2.1.2.1.1-.1 1.4-1.8 1.9-3.4l.7-2.6c.4.7 1.4 1.3 2.5 1.3 3.3 0 5.6-3 5.6-7.1C18.4 5.7 15.9 3 12.2 3z" />
      </svg>
    ),
  },
];

export const Footer: React.FC = () => {
  const { openOverlay, language } = useStore();
  const t = UI_TEXT[language];
  const [openCol, setOpenCol] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="ms-footer">
      <div className="ms-container ms-footer-grid" style={{ paddingInline: 0 }}>
        {FOOTER_COLUMNS.map((col) => {
          const isOpen = openCol === col.id;
          return (
            <div key={col.id} className="ms-footer-col">
              <button
                type="button"
                className="ms-footer-acc-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpenCol(isOpen ? null : col.id)}
              >
                <span>{trNav(col.heading, language)}</span>
                <span className="ms-footer-acc-plus" aria-hidden="true">
                  {isOpen ? <Minus size={16} strokeWidth={1.5} /> : <Plus size={16} strokeWidth={1.5} />}
                </span>
              </button>

              <ul className={`ms-footer-links ${isOpen ? 'is-open' : ''}`}>
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.action === 'live-chat' ? (
                      <button
                        type="button"
                        className="ms-footer-link"
                        onClick={() => openOverlay('live-chat')}
                      >
                        {trNav(link.label, language)}
                      </button>
                    ) : (
                      <Link to={link.to} className="ms-footer-link">
                        {trNav(link.label, language)}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}

        {/* Newsletter Column */}
        <div className="ms-footer-newsletter">
          <p className="ms-label" style={{ fontWeight: 600 }}>
            {t.signUpEmails}
          </p>
          <form className="ms-newsletter-form" onSubmit={handleSubmit}>
            <label htmlFor="ms-footer-email" className="sr-only">
              Email address
            </label>
            <input
              id="ms-footer-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubscribed(false);
              }}
              placeholder={t.enterEmail}
              className="ms-input"
            />
            <button type="submit" className="ms-btn-primary">
              {t.submit}
            </button>
          </form>

          {subscribed && (
            <p style={{ fontSize: '12px', color: 'var(--ms-success)', marginTop: '10px' }}>
              {t.subscribedMsg}
            </p>
          )}

          <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginTop: '14px', lineHeight: 1.6 }}>
            {language === 'vi' ? (
              <>
                <Link to="/info/privacy" style={{ textDecoration: 'underline' }}>
                  Nhấn vào đây
                </Link>{' '}
                để xem chính sách bảo mật của Maison Solène, hoặc{' '}
                <Link to="/info/client-support" style={{ textDecoration: 'underline' }}>
                  liên hệ chúng tôi
                </Link>
                .
              </>
            ) : (
              <>
                <Link to="/info/privacy" style={{ textDecoration: 'underline' }}>
                  Click here
                </Link>{' '}
                to read Maison Solène&apos;s privacy notice. Or{' '}
                <Link to="/info/client-support" style={{ textDecoration: 'underline' }}>
                  contact us
                </Link>
                .
              </>
            )}
          </p>
        </div>
      </div>

      {/* Social Icons Row */}
      <div className="ms-footer-social-bar">
        {SOCIAL_LINKS.map((s) => (
          <Link
            key={s.id}
            to="/discover"
            className="ms-social-square"
            aria-label={`Maison Solène on ${s.label}`}
          >
            {s.svg}
          </Link>
        ))}
      </div>

      {/* Legal Row */}
      <div className="ms-footer-legal">
        <div className="ms-legal-links">
          {LEGAL_LINKS.map((item) => (
            <Link key={item.label} to={item.to}>
              {trNav(item.label, language)}
            </Link>
          ))}
        </div>
        <p className="ms-copyright">
          {language === 'vi'
            ? '© BẢN QUYỀN 2026 MAISON SOLÈNE. BẢO LƯU MỌI QUYỀN.'
            : '© COPYRIGHT 2026 MAISON SOLÈNE. ALL RIGHTS RESERVED.'}
        </p>
      </div>
    </footer>
  );
};
