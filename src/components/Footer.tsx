import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus } from 'lucide-react';
import { FOOTER_COLUMNS, LEGAL_LINKS } from '../data/navigation';
import { useStore } from '../context/StoreContext';

const SOCIAL_LINKS = [
  { id: 'ig', label: 'Instagram', abbr: 'IG' },
  { id: 'fb', label: 'Facebook', abbr: 'f' },
  { id: 'yt', label: 'YouTube', abbr: '▶' },
  { id: 'x', label: 'X', abbr: 'X' },
  { id: 'pt', label: 'Pinterest', abbr: 'P' },
];

export const Footer: React.FC = () => {
  const { openOverlay } = useStore();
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
                <span>{col.heading}</span>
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
                        {link.label}
                      </button>
                    ) : (
                      <Link to={link.to} className="ms-footer-link">
                        {link.label}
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
            SIGN UP FOR EMAILS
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
              placeholder="ENTER EMAIL ADDRESS"
              className="ms-input"
            />
            <button type="submit" className="ms-btn-primary">
              SUBMIT
            </button>
          </form>

          {subscribed && (
            <p style={{ fontSize: '12px', color: 'var(--ms-success)', marginTop: '10px' }}>
              Thank you for subscribing to Maison Solène private previews.
            </p>
          )}

          <p style={{ fontSize: '12px', color: 'var(--ms-muted)', marginTop: '14px', lineHeight: 1.6 }}>
            <Link to="/info/privacy" style={{ textDecoration: 'underline' }}>
              Click here
            </Link>{' '}
            to read Maison Solène&apos;s privacy notice. Or{' '}
            <Link to="/info/client-support" style={{ textDecoration: 'underline' }}>
              contact us
            </Link>
            .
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
            {s.abbr}
          </Link>
        ))}
      </div>

      {/* Legal Row */}
      <div className="ms-footer-legal">
        <div className="ms-legal-links">
          {LEGAL_LINKS.map((item) => (
            <Link key={item.label} to={item.to}>
              {item.label}
            </Link>
          ))}
        </div>
        <p className="ms-copyright">© COPYRIGHT 2026 MAISON SOLÈNE. ALL RIGHTS RESERVED.</p>
      </div>
    </footer>
  );
};
