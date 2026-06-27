import React from 'react';

/**
 * Lovelace Photo Co. — Tag / Badge
 * Pill-shaped. Dark for identity, gold for info, action for highlight, neutral default.
 */
const VARIANTS = {
  dark:    { background: 'var(--shade)', color: 'var(--shade-200)', border: 'none' },
  gold:    { background: 'var(--secondary-ultra-light)', color: 'var(--secondary)', border: '0.5px solid var(--secondary)' },
  action:  { background: 'var(--action)', color: 'var(--shade-100)', border: 'none' },
  neutral: { background: 'var(--shade-200)', color: 'var(--shade-800)', border: 'none' },
};

export function Tag({ variant = 'neutral', children, style, ...rest }) {
  const v = VARIANTS[variant] || VARIANTS.neutral;
  return (
    <span
      style={{
        display: 'inline-block',
        fontFamily: 'var(--font-primary)',
        fontSize: 'var(--text-xs)',
        fontWeight: 'var(--weight-medium)',
        letterSpacing: '0.05em',
        padding: '3px 9px',
        borderRadius: 'var(--radius-pill)',
        lineHeight: 1.5,
        ...v,
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
