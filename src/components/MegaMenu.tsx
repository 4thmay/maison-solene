import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MEGA_MENU_DATA, type MegaMenuKey } from '../data/navigation';
import { useStore } from '../context/StoreContext';
import { trNav } from '../i18n/translations';

export interface MegaMenuProps {
  menuKey: MegaMenuKey;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ menuKey, onClose }) => {
  const { language } = useStore();
  const railItems = MEGA_MENU_DATA[menuKey] ?? MEGA_MENU_DATA.women;
  const [activeId, setActiveId] = useState(railItems[0]?.id ?? '');

  useEffect(() => {
    setActiveId(railItems[0]?.id ?? '');
  }, [menuKey, railItems]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const activeGroup = railItems.find((item) => item.id === activeId) ?? railItems[0];
  const hasTwoCols = Boolean(activeGroup?.secondaryLinks && activeGroup.secondaryLinks.length > 0);

  return (
    <>
      <div className="ms-megamenu-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="ms-megamenu-panel" role="region" aria-label={`${menuKey} menu`}>
        <div className="ms-megamenu-rail">
          {railItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`ms-megamenu-rail-btn ${activeGroup?.id === item.id ? 'is-active' : ''} ${
                item.accent === 'gold' ? 'is-gold' : ''
              }`}
              onMouseEnter={() => setActiveId(item.id)}
              onFocus={() => setActiveId(item.id)}
              onClick={() => setActiveId(item.id)}
            >
              {trNav(item.label, language)}
            </button>
          ))}
        </div>

        {activeGroup && (
          <div
            className="ms-megamenu-body"
            style={{
              gridTemplateColumns: hasTwoCols ? '220px 220px 1fr' : '220px 1fr',
            }}
          >
            <div style={{ gridColumn: hasTwoCols ? '1 / span 2' : '1 / 2' }}>
              <h3 className="ms-megamenu-col-head">{trNav(activeGroup.heading, language)}</h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: hasTwoCols ? '1fr 1fr' : '1fr',
                  gap: '12px 32px',
                }}
              >
                <ul className="ms-megamenu-links">
                  {activeGroup.links.map((link) => (
                    <li key={`${activeGroup.id}-${link.label}`}>
                      <Link to={link.to} className="ms-megamenu-link" onClick={onClose}>
                        {trNav(link.label, language)}
                      </Link>
                    </li>
                  ))}
                </ul>

                {hasTwoCols && activeGroup.secondaryLinks && (
                  <ul className="ms-megamenu-links">
                    {activeGroup.secondaryLinks.map((link) => (
                      <li key={`${activeGroup.id}-sec-${link.label}`}>
                        <Link to={link.to} className="ms-megamenu-link" onClick={onClose}>
                          {trNav(link.label, language)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div
              className="ms-megamenu-tiles"
              style={{
                gridTemplateColumns: `repeat(${activeGroup.featuredTiles.length}, 1fr)`,
                maxWidth: activeGroup.featuredTiles.length === 1 ? '280px' : 'none',
                justifySelf: activeGroup.featuredTiles.length === 1 ? 'end' : 'stretch',
                width: '100%',
              }}
            >
              {activeGroup.featuredTiles.map((tile) => (
                <Link
                  key={tile.id}
                  to={tile.to}
                  onClick={onClose}
                  style={{
                    position: 'relative',
                    aspectRatio: '3 / 4',
                    background: '#161e29',
                    color: '#FFFFFF',
                    padding: '18px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={tile.image}
                    alt={tile.title}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(10,16,25,0.08) 0%, rgba(10,16,25,0.68) 100%)',
                    }}
                  />
                  <span className="ms-eyebrow" style={{ position: 'relative', zIndex: 1, opacity: 0.9 }}>
                    {trNav(tile.eyebrow, language)}
                  </span>
                  <span
                    className="ms-serif"
                    style={{ position: 'relative', zIndex: 1, fontSize: '22px', marginTop: '4px' }}
                  >
                    {trNav(tile.title, language)}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
};
