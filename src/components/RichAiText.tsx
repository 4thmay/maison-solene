import React from 'react';

interface RichAiTextProps {
  text: string;
}

/**
 * Safe, lightweight inline Markdown renderer for AI chat & Business Copilot responses.
 * Renders **bold**, bullet lists (- / * / •), and numbered lists cleanly without dangerouslySetInnerHTML.
 */
function renderInlineBold(line: string, keyPrefix: string): React.ReactNode[] {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={`${keyPrefix}-b-${idx}`} style={{ fontWeight: 600 }}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>;
  });
}

export const RichAiText: React.FC<RichAiTextProps> = ({ text }) => {
  const lines = text.split('\n');
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];
  let blockKey = 0;

  const flushList = () => {
    if (listItems.length === 0) return;
    const current = listItems;
    listItems = [];
    blocks.push(
      <ul
        key={`ul-${blockKey++}`}
        style={{
          margin: '6px 0',
          paddingLeft: '18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          listStyleType: 'disc',
        }}
      >
        {current.map((item, i) => (
          <li key={`li-${blockKey}-${i}`} style={{ lineHeight: 1.55 }}>
            {renderInlineBold(item, `li-${blockKey}-${i}`)}
          </li>
        ))}
      </ul>
    );
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushList();
      continue;
    }
    const bulletMatch = trimmed.match(/^(?:[-*•])\s+(.*)$/);
    if (bulletMatch) {
      listItems.push(bulletMatch[1]);
      continue;
    }
    flushList();
    blocks.push(
      <p
        key={`p-${blockKey++}`}
        style={{
          margin: blocks.length === 0 ? 0 : '6px 0 0',
          lineHeight: 1.6,
        }}
      >
        {renderInlineBold(trimmed, `p-${blockKey}`)}
      </p>
    );
  }
  flushList();

  return <>{blocks}</>;
};
