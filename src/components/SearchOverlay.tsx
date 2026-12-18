import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { TRENDING_SEARCHES, searchSlots } from '../data/slots';
import { useStore } from '../context/StoreContext';
import { UI_TEXT, trNav } from '../i18n/translations';
import { ProductSlotCard } from './EmptySlots';

export const SearchOverlay: React.FC = () => {
  const { activeOverlay, closeOverlay, language } = useStore();
  const t = UI_TEXT[language];
  const isOpen = activeOverlay === 'search';
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeOverlay();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, closeOverlay]);

  if (!isOpen) return null;

  const { suggestions, relatedCategories, slots } = searchSlots(query);
  const isTyping = query.trim().length > 0;

  const submitSearch = (term: string) => {
    const clean = term.trim();
    closeOverlay();
    navigate(clean ? `/search?q=${encodeURIComponent(clean)}` : '/search');
  };

  return (
    <>
      <div className="ms-backdrop" onClick={closeOverlay} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search Maison Solène"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 'var(--z-drawer)' as unknown as number,
          background: 'var(--ms-canvas)',
          overflowY: 'auto',
        }}
      >
        <div className="ms-container" style={{ paddingBlock: '20px 44px' }}>
          {/* Search input row */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitSearch(query);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '28px',
            }}
          >
            <div
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                background: 'var(--ms-surface)',
                paddingInline: '16px',
                minHeight: '52px',
              }}
            >
              <Search size={18} strokeWidth={1.6} color="#6D6E71" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                style={{
                  flex: 1,
                  border: 'none',
                  background: 'transparent',
                  outline: 'none',
                  fontSize: '16px',
                  fontFamily: 'var(--font-serif)',
                }}
              />
              {isTyping && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="ms-eyebrow"
                  style={{ color: 'var(--ms-muted)', padding: '6px' }}
                >
                  {language === 'vi' ? 'XÓA' : 'CLEAR'}
                </button>
              )}
            </div>
            <button
              type="button"
              className="ms-icon-btn"
              onClick={closeOverlay}
              aria-label="Close search"
            >
              <X size={22} strokeWidth={1.5} />
            </button>
          </form>

          {/* Trending chips strip (great on mobile, also clean on desktop when empty) */}
          {!isTyping && (
            <div style={{ marginBottom: '28px' }}>
              <p className="ms-label" style={{ marginBottom: '12px' }}>
                {t.trendingSearches}
              </p>
              <div className="ms-hscroll" style={{ gap: '10px', paddingBottom: '4px' }}>
                {TRENDING_SEARCHES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    className="ms-pill"
                    onClick={() => submitSearch(term)}
                  >
                    <Search size={13} strokeWidth={1.6} color="#6D6E71" />
                    <span>{trNav(term, language)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Split live results / recommendations */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isTyping ? 'repeat(auto-fit, minmax(260px, 1fr))' : '1fr',
              gap: '32px',
            }}
          >
            {isTyping && (
              <div style={{ maxWidth: '300px' }}>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
                  {suggestions.map((item) => (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => submitSearch(item)}
                        style={{ fontSize: '14px', fontWeight: 500, color: 'var(--ms-navy)' }}
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>

                <p className="ms-eyebrow" style={{ color: 'var(--ms-muted)', marginBottom: '12px' }}>
                  {language === 'vi' ? 'DANH MỤC LIÊN QUAN' : 'RELATED CATEGORIES'}
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {relatedCategories.map((cat) => (
                    <li key={cat.label}>
                      <Link
                        to={cat.to}
                        onClick={closeOverlay}
                        style={{ fontSize: '13px', color: 'var(--ms-ink-soft)' }}
                      >
                        {trNav(cat.label, language)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '18px',
                }}
              >
                <h2 className="ms-serif" style={{ fontSize: '26px', color: 'var(--ms-navy)' }}>
                  {isTyping
                    ? language === 'vi'
                      ? 'Sản Phẩm Nổi Bật'
                      : 'Featured Products'
                    : t.recommendedForYou}
                </h2>
                {isTyping && (
                  <button
                    type="button"
                    className="ms-pill is-active"
                    onClick={() => submitSearch(query)}
                    style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase' }}
                  >
                    {language === 'vi' ? 'XEM TẤT CẢ' : 'VIEW ALL'}
                  </button>
                )}
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
                  gap: '12px',
                }}
              >
                {slots.slice(0, 4).map((slot) => (
                  <ProductSlotCard key={slot.id} slot={slot} compact />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
