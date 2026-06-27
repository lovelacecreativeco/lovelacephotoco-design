import React from 'react';
import { Eyebrow } from './Eyebrow.jsx';

/**
 * Lovelace Photo Co. — Section Header
 * The brand's signature section opener: eyebrow → gold rule → Odibee headline
 * → optional Mr Dafoe script sub-line.
 */
export function SectionHeader({
  eyebrow,
  title,
  script,
  align = 'left',
  onDark = false,
  style,
  ...rest
}) {
  return (
    <div style={{ textAlign: align, ...style }} {...rest}>
      {eyebrow && (
        <Eyebrow
          rule
          color={onDark ? 'var(--secondary-medium)' : 'var(--secondary)'}
          style={align === 'center' ? { display: 'inline-block' } : undefined}
        >
          {eyebrow}
        </Eyebrow>
      )}
      {title && (
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--h2)',
            fontWeight: 'var(--weight-regular)',
            lineHeight: 'var(--heading-line-height)',
            letterSpacing: 'var(--heading-letter-spacing)',
            color: onDark ? 'var(--shade-100)' : 'var(--action)',
            margin: eyebrow ? '14px 0 0' : 0,
          }}
        >
          {title}
        </h2>
      )}
      {script && (
        <p
          style={{
            fontFamily: 'var(--font-secondary)',
            fontSize: 'clamp(20px, 3vw, 30px)',
            fontWeight: 'var(--weight-regular)',
            lineHeight: 'var(--script-line-height)',
            color: onDark ? 'var(--secondary-medium)' : 'var(--shade-800)',
            margin: '8px 0 0',
          }}
        >
          {script}
        </p>
      )}
    </div>
  );
}
