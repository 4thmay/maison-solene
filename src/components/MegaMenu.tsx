import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { DepartmentSlug } from '../data/slots';
import { MEGA_MENU_DATA } from '../data/navigation';

export interface MegaMenuProps {
  department: DepartmentSlug;
  onClose: () => void;
}

const TILE_IMAGES: Record<DepartmentSlug, string[]> = {
  women: [
    '/images/products/women-cashmere-sweater.jpg',
    '/images/products/women-navy-dress.jpg',
    '/images/brand/accessory-handbag-clasp.jpg',
  ],
  men: [
    '/images/products/men-wool-overcoat.jpg',
    '/images/products/men-quarterzip-pullover.jpg',
    '/images/brand/accessory-leather-goods.jpg',
  ],
  'kids-baby': [
    '/images/products/kids-knit-cardigan.jpg',
    '/images/brand/apparel-knit-embroidery.jpg',
    '/images/brand/accessory-scarf-giftbox.jpg',
  ],
  home: [
    '/images/products/home-cashmere-throw.jpg',
    '/images/brand/accessory-scarf-giftbox.jpg',
    '/images/products/hero-signature-gifting.jpg',
  ],
  gifts: [
    '/images/products/hero-signature-gifting.jpg',
    '/images/brand/accessory-scarf-giftbox.jpg',
    '/images/brand/accessory-handbag-clasp.jpg',
  ],
  sale: [
    '/images/products/women-trench-coat.jpg',
    '/images/products/men-wool-overcoat.jpg',
    '/images/brand/accessory-eyewear-loafer.jpg',
  ],
};

export const MegaMenu: React.FC<MegaMenuProps> = ({ department, onClose }) => {
  const railItems = MEGA_MENU_DATA[department] ?? MEGA_MENU_DATA.women;
  const [activeId, setActiveId] = useState(railItems[0]?.id ?? '');

  useEffect(() => {
    setActiveId(railItems[0]?.id ?? '');
  }, [department, railItems]);

  const activeGroup = railItems.find((item) => item.id === activeId) ?? railItems[0];
  const deptImages = TILE_IMAGES[department] ?? TILE_IMAGES.women;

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
              {activeGroup.featuredTiles.map((tile, idx) => (
                <Link
                  key={tile.title}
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
                    src={deptImages[idx % deptImages.length]}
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
