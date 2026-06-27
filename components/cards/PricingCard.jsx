import React from 'react';
import { Button } from '../core/Button.jsx';

/**
 * Lovelace Photo Co. — Pricing Card
 * Transparent package card. Featured variant gets a terracotta header band,
 * full terracotta border, and an inverse CTA. Gold ✦ checklist markers.
 */
export function PricingCard({
  name,
  price,
  cadence = '',
  blurb,
  features = [],
  featured = false,
  badge = 'Most booked',
  ctaLabel = 'Select this package →',
  onSelect,
  style,
  ...rest
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--base)',
        border: featured ? '1.5px solid var(--action)' : '0.5px solid var(--accent)',
        borderRadius: 'var(--radius-l)',
        overflow: 'hidden',
        boxShadow: featured ? 'var(--shadow-m)' : 'none',
        ...style,
      }}
      {...rest}
    >
      <div
        style={{
          background: featured ? 'var(--action)' : 'transparent',
          padding: featured ? 'var(--space-m)' : 'var(--space-m) var(--space-m) 0',
          textAlign: 'center',
        }}
      >
        {featured && (
          <span
            style={{
              fontFamily: 'var(--font-primary)',
              fontSize: '9px',
              fontWeight: 'var(--weight-medium)',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'rgba(250,247,242,0.85)',
              display: 'block',
              marginBottom: '8px',
            }}
          >
            {badge}
          </span>
        )}
        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '24px',
            fontWeight: 'var(--weight-regular)',
            color: featured ? 'var(--shade-100)' : 'var(--action)',
            margin: 0,
            lineHeight: 1,
          }}
        >
          {name}
        </h3>
      </div>

      <div style={{ padding: 'var(--space-m)', textAlign: 'center' }}>
        <div style={{ marginBottom: 'var(--space-s)' }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '40px',
              color: 'var(--shade-900)',
              lineHeight: 1,
            }}
          >
            {price}
          </span>
          {cadence && (
            <span
              style={{
                fontFamily: 'var(--font-primary)',
                fontSize: '11px',
                color: 'var(--shade-600)',
                marginLeft: '4px',
              }}
            >
              {cadence}
            </span>
          )}
        </div>
        {blurb && (
          <p
            style={{
              fontFamily: 'var(--font-secondary)',
              fontSize: '18px',
              color: 'var(--secondary)',
              margin: '0 0 var(--space-s)',
            }}
          >
            {blurb}
          </p>
        )}
        <ul style={{ listStyle: 'none', margin: '0 0 var(--space-m)', padding: 0, textAlign: 'left' }}>
          {features.map((f, i) => (
            <li
              key={i}
              style={{
                fontFamily: 'var(--font-primary)',
                fontSize: 'var(--text-s)',
                fontWeight: 'var(--weight-light)',
                color: 'var(--shade-800)',
                lineHeight: 1.5,
                padding: '6px 0',
                borderBottom: i < features.length - 1 ? '0.5px solid var(--accent)' : 'none',
                display: 'flex',
                gap: '10px',
              }}
            >
              <span style={{ color: 'var(--secondary)', flex: 'none' }}>✦</span>
              {f}
            </li>
          ))}
        </ul>
        <Button
          variant={featured ? 'primary' : 'outline'}
          onClick={() => onSelect && onSelect(name)}
          style={{ width: '100%' }}
        >
          {ctaLabel}
        </Button>
      </div>
    </div>
  );
}
