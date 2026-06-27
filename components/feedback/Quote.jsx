import React from 'react';

/**
 * Lovelace Photo Co. — Quote / Testimonial
 * Mr Dafoe quote with a giant ghost quotemark behind, gold rule, and
 * spaced-caps attribution. Defaults to the dark espresso section treatment.
 */
export function Quote({ children, author, meta, onDark = true, align = 'center', style, ...rest }) {
  const fg = onDark ? 'var(--shade-100)' : 'var(--shade-800)';
  const gold = onDark ? 'var(--secondary-medium)' : 'var(--secondary)';
  return (
    <figure
      style={{
        position: 'relative',
        margin: 0,
        textAlign: align,
        padding: '0 var(--space-s)',
        ...style,
      }}
      {...rest}
    >
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-0.45em',
          left: align === 'center' ? '50%' : '-0.1em',
          transform: align === 'center' ? 'translateX(-50%)' : 'none',
          fontFamily: 'var(--font-display)',
          fontSize: '200px',
          lineHeight: 1,
          color: 'rgba(175,77,2,0.09)',
          pointerEvents: 'none',
          userSelect: 'none',
          zIndex: 0,
        }}
      >
        &ldquo;
      </span>
      <blockquote
        style={{
          position: 'relative',
          zIndex: 1,
          fontFamily: 'var(--font-secondary)',
          fontSize: 'clamp(24px, 4vw, 32px)',
          lineHeight: 'var(--script-line-height)',
          color: fg,
          margin: 0,
          maxWidth: '640px',
          marginLeft: align === 'center' ? 'auto' : 0,
          marginRight: align === 'center' ? 'auto' : 0,
        }}
      >
        {children}
      </blockquote>
      <span
        style={{
          display: 'block',
          width: '28px',
          height: '2px',
          background: gold,
          margin: align === 'center' ? '22px auto 0' : '22px 0 0',
        }}
      />
      {author && (
        <figcaption
          style={{
            fontFamily: 'var(--font-primary)',
            fontSize: '10px',
            fontWeight: 'var(--weight-medium)',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: gold,
            marginTop: '14px',
          }}
        >
          {author}
          {meta && (
            <span style={{ color: onDark ? 'rgba(250,247,242,0.45)' : 'var(--shade-600)', marginLeft: '8px' }}>
              {meta}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
