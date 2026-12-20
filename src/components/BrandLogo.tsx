import React from 'react';

export interface BrandLogoProps {
  variant?: 'wordmark' | 'monogram' | 'lockup';
  tone?: 'navy' | 'white' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const TONE_MAP = {
  navy: '#041E3A',
  white: '#FFFFFF',
  gold: '#9C7A3C',
} as const;

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'wordmark',
  tone = 'navy',
  size = 'md',
  className = '',
}) => {
  const color = TONE_MAP[tone];

  if (variant === 'lockup') {
    if (tone === 'white') {
      const iconDim = size === 'sm' ? 30 : size === 'lg' ? 46 : 36;
      const textSize = size === 'sm' ? '15.5px' : size === 'lg' ? '24px' : '18px';
      return (
        <span
          className={className}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            whiteSpace: 'nowrap',
          }}
        >
          <svg
            width={iconDim}
            height={iconDim}
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            style={{ flexShrink: 0 }}
          >
            <text
              x="14"
              y="88"
              fill="#D4B675"
              fontFamily="'Cormorant Garamond', Georgia, serif"
              fontSize="78"
              fontWeight="500"
              letterSpacing="-4"
            >
              M
            </text>
            <text
              x="52"
              y="102"
              fill="#D4B675"
              fontFamily="'Cormorant Garamond', Georgia, serif"
              fontSize="84"
              fontWeight="500"
            >
              S
            </text>
            <line
              x1="34"
              y1="112"
              x2="86"
              y2="112"
              stroke="#D4B675"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: textSize,
              fontWeight: 600,
              letterSpacing: '0.2em',
              color: '#FFFFFF',
              textTransform: 'uppercase',
              lineHeight: 1,
            }}
          >
            MAISON SOLÈNE
          </span>
        </span>
      );
    }
    const width = size === 'sm' ? 112 : size === 'lg' ? 210 : 156;
    return (
      <img
        src="/images/maison-solene-logo.png"
        alt="Maison Solène"
        width={width}
        style={{
          width,
          height: 'auto',
          mixBlendMode: 'multiply',
          objectFit: 'contain',
        }}
        className={className}
      />
    );
  }

  if (variant === 'monogram') {
    const dim = size === 'sm' ? 28 : size === 'lg' ? 68 : 44;
    return (
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Maison Solène MS Monogram"
        className={className}
      >
        {/* Intertwined serif MS monogram matching the Maison Solène crest */}
        <text
          x="14"
          y="88"
          fill={color}
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="78"
          fontWeight="500"
          letterSpacing="-4"
        >
          M
        </text>
        <text
          x="52"
          y="102"
          fill={color}
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="84"
          fontWeight="500"
        >
          S
        </text>
        <line
          x1="34"
          y1="112"
          x2="86"
          y2="112"
          stroke={color}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  const fontSize = size === 'sm' ? '15px' : size === 'lg' ? '26px' : '19px';
  const letterSpacing = size === 'sm' ? '0.22em' : '0.26em';

  return (
    <span
      className={className}
      style={{
        fontFamily: 'var(--font-serif)',
        fontSize,
        fontWeight: 500,
        letterSpacing,
        color,
        textTransform: 'uppercase',
        lineHeight: 1,
        whiteSpace: 'nowrap',
        display: 'inline-flex',
        alignItems: 'center',
      }}
    >
      MAISON SOLÈNE
    </span>
  );
};
