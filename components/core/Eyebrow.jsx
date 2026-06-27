import React from 'react';

/**
 * Lovelace Photo Co. — Eyebrow / Kicker
 * Gold, uppercase, wide-tracked label. Optional 28px gold rule beneath.
 * Always sits ABOVE a headline.
 */
export function Eyebrow({ children, rule = false, color, style, ...rest }) {
  return (
    <div style={{ ...style }} {...rest}>
      <span
        style={{
          fontFamily: 'var(--font-primary)',
          fontSize: 'var(--text-xs)',
          fontWeight: 'var(--weight-medium)',
          letterSpacing: 'var(--eyebrow-letter-spacing)',
          textTransform: 'uppercase',
          color: color || 'var(--secondary)',
          display: 'block',
        }}
      >
        {children}
      </span>
      {rule && (
        <span
          style={{
            display: 'block',
            width: '28px',
            height: '2px',
            background: 'var(--secondary)',
            marginTop: '10px',
          }}
        />
      )}
    </div>
  );
}
