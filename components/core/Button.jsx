import React from 'react';

/**
 * Lovelace Photo Co. — Button
 * Five brand variants. Tight 3px radius, Overpass, spaced caps optional.
 */
const VARIANTS = {
  primary: {
    background: 'var(--action)', color: 'var(--shade-100)', border: 'none',
    '--hover-bg': 'var(--action-hover)',
  },
  outline: {
    background: 'transparent', color: 'var(--action)', border: '1.5px solid var(--action)',
    '--hover-bg': 'var(--action-trans-10)',
  },
  ghost: {
    background: 'transparent', color: 'var(--shade-900)', border: '1px solid var(--secondary)',
    '--hover-bg': 'var(--secondary-ultra-light)',
  },
  dark: {
    background: 'var(--shade)', color: 'var(--shade-100)', border: 'none',
    '--hover-bg': 'var(--shade-800)',
  },
  inverse: {
    background: 'var(--shade-100)', color: 'var(--action)', border: 'none',
    '--hover-bg': 'var(--shade-200)',
  },
};

const SIZES = {
  s: { padding: '7px 16px', fontSize: '11px' },
  m: { padding: '10px 22px', fontSize: 'var(--text-s)' },
  l: { padding: '14px 30px', fontSize: 'var(--text-m)' },
};

export function Button({
  variant = 'primary',
  size = 'm',
  disabled = false,
  href,
  children,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const v = VARIANTS[variant] || VARIANTS.primary;
  const s = SIZES[size] || SIZES.m;
  const css = {
    fontFamily: 'var(--font-primary)',
    fontWeight: variant === 'inverse' ? 'var(--weight-medium)' : 'var(--weight-regular)',
    letterSpacing: 'var(--btn-letter-spacing)',
    borderRadius: 'var(--radius-s)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'var(--transition)',
    display: 'inline-block',
    textAlign: 'center',
    textDecoration: 'none',
    lineHeight: 1.2,
    opacity: disabled ? 0.45 : 1,
    background: hover && !disabled ? v['--hover-bg'] : v.background,
    color: v.color,
    border: v.border,
    ...s,
    ...style,
  };
  const Tag = href ? 'a' : 'button';
  return (
    <Tag
      href={href}
      disabled={href ? undefined : disabled}
      style={css}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...rest}
    >
      {children}
    </Tag>
  );
}
