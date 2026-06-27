import React from 'react';
import { Eyebrow } from '../core/Eyebrow.jsx';

/**
 * Lovelace Photo Co. — Venue Card
 * Horizontal: square image left, content right. Gold eyebrow, Odibee title,
 * muted body. Hairline linen border.
 */
export function VenueCard({ image, kicker, title, body, style, ...rest }) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 'var(--space-m)',
        alignItems: 'center',
        padding: 'var(--space-s)',
        background: 'var(--base)',
        border: '0.5px solid var(--accent)',
        borderRadius: 'var(--radius-m)',
        ...style,
      }}
      {...rest}
    >
      <div
        style={{
          width: '80px',
          height: '80px',
          flex: 'none',
          borderRadius: 'var(--radius-s)',
          background: image
            ? `url(${image}) center/cover no-repeat`
            : 'linear-gradient(135deg, var(--secondary-light), var(--primary-light))',
        }}
      />
      <div style={{ minWidth: 0 }}>
        {kicker && <Eyebrow>{kicker}</Eyebrow>}
        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '20px',
            fontWeight: 'var(--weight-regular)',
            color: 'var(--shade-900)',
            margin: kicker ? '6px 0 0' : 0,
            lineHeight: 1.05,
          }}
        >
          {title}
        </h3>
        {body && (
          <p
            style={{
              fontFamily: 'var(--font-primary)',
              fontSize: 'var(--text-s)',
              fontWeight: 'var(--weight-light)',
              lineHeight: 1.6,
              color: 'var(--shade-600)',
              margin: '6px 0 0',
            }}
          >
            {body}
          </p>
        )}
      </div>
    </div>
  );
}
