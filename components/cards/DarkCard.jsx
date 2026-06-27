import React from 'react';

/**
 * Lovelace Photo Co. — Dark Card
 * Espresso card with a 3px terracotta top accent. Cream heading, gold sub-text.
 * For feature callouts, process steps, testimonials on light sections.
 */
export function DarkCard({ step, title, body, style, children, ...rest }) {
  return (
    <div
      style={{
        background: 'var(--shade-900)',
        borderTop: '3px solid var(--action)',
        borderRadius: 'var(--radius-m)',
        padding: 'var(--space-l) var(--space-m) var(--space-m)',
        ...style,
      }}
      {...rest}
    >
      {step != null && (
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '34px',
            color: 'var(--action)',
            lineHeight: 1,
            display: 'block',
          }}
        >
          {step}
        </span>
      )}
      {title && (
        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '22px',
            fontWeight: 'var(--weight-regular)',
            color: 'var(--shade-100)',
            margin: step != null ? '12px 0 0' : 0,
            lineHeight: 1.1,
          }}
        >
          {title}
        </h3>
      )}
      {body && (
        <p
          style={{
            fontFamily: 'var(--font-primary)',
            fontSize: 'var(--text-s)',
            fontWeight: 'var(--weight-light)',
            lineHeight: 1.7,
            color: 'rgba(250,247,242,0.7)',
            margin: '10px 0 0',
          }}
        >
          {body}
        </p>
      )}
      {children}
    </div>
  );
}
