import React from 'react';

/**
 * Lovelace Photo Co. — Script Accent
 * Mr Dafoe romantic accent line. NEVER a standalone headline — always pairs
 * with surrounding type (sub-lines, pull phrases, "captured honestly").
 */
export function ScriptAccent({ children, size = 'm', color, style, ...rest }) {
  const SIZES = { s: '20px', m: '28px', l: 'clamp(32px, 5vw, 48px)' };
  return (
    <span
      style={{
        fontFamily: 'var(--font-secondary)',
        fontSize: SIZES[size] || SIZES.m,
        fontWeight: 'var(--weight-regular)',
        lineHeight: 'var(--script-line-height)',
        color: color || 'var(--shade-800)',
        display: 'inline-block',
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
