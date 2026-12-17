import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { DepartmentSlug } from '../data/slots';
import { MEGA_MENU_DATA } from '../data/navigation';
import { BrandLogo } from './BrandLogo';

export interface MegaMenuProps {
  department: DepartmentSlug;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ department, onClose }) => {
  const railItems = MEGA_MENU_DATA[department] ?? MEGA_MENU_DATA.women;
  const [activeId, setActiveId] = useState(railItems[0]?.id ?? '');

  useEffect(() => {
    setActiveId(railItems[0]?.id ?? '');
  }, [department, railItems]);

  const activeGroup = railItems.find((item) => item.id === activeId) ?? railItems[0];

  return (
    <>
      <div className="ms-megamenu-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="ms-megamenu-panel" role="region" aria-label={`${department} menu`}>
        <div className="ms-megamenu-rail">
          {railItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`ms-megamenu-rail-btn ${activeGroup?.id === item.id ? 'is-active' : ''} ${
                item.accent === 'gold' ? 'is-gold' : ''
              }`}
              onMouseEnter={() => setActiveId(item.id)}
              onClick={() => setActiveId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {activeGroup && (
          <div className="ms-megamenu-body">
            <div>
              <h3 className="ms-megamenu-col-head">{activeGroup.heading}</h3>
              <ul className="ms-megamenu-links">
                {activeGroup.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="ms-megamenu-link" onClick={onClose}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ms-megamenu-tiles">
              {activeGroup.featuredTiles.map((tile) => (
                <Link
                  key={tile.title}
                  to={tile.to}
                  onClick={onClose}
                  style={{
                    position: 'relative',
                    aspectRatio: '3 / 4',
                    background:
                      'linear-gradient(160deg, #25303f 0%, #161e29 62%, #0e141d 100%)',
                    color: '#FFFFFF',
                    padding: '18px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    overflow: 'hidden',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '9px',
                      letterSpacing: '0.16em',
                      opacity: 0.45,
                    }}
                  >
                    {tile.slotTag}
                  </span>
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      opacity: 0.14,
                    }}
                    aria-hidden="true"
                  >
                    <BrandLogo variant="monogram" tone="gold" size="md" />
                  </div>
                  <span className="ms-eyebrow" style={{ position: 'relative', zIndex: 1, opacity: 0.85 }}>
                    {tile.eyebrow}
                  </span>
                  <span
                    className="ms-serif"
                    style={{ position: 'relative', zIndex: 1, fontSize: '22px', marginTop: '4px' }}
                  >
                    {tile.title}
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
