import React from 'react';

/**
 * Lovelace Photo Co. — Proof / Stats Bar
 * Espresso bar of terracotta Odibee numbers with gold spaced-caps labels,
 * divided by hairline gold rules.
 */
export function StatBar({ stats = [], style, ...rest }) {
  return (
    <div
      style={{
        background: 'var(--shade-900)',
        display: 'flex',
        alignItems: 'stretch',
        borderRadius: 'var(--radius-m)',
        overflow: 'hidden',
        ...style,
      }}
      {...rest}
    >
      {stats.map((s, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            padding: 'var(--space-m) var(--space-s)',
            textAlign: 'center',
            borderRight: i < stats.length - 1 ? '0.5px solid rgba(122,94,42,0.25)' : 'none',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '28px',
              color: 'var(--action)',
              lineHeight: 1,
            }}
          >
            {s.value}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-primary)',
              fontSize: '9px',
              fontWeight: 'var(--weight-medium)',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--secondary-medium)',
              marginTop: '6px',
            }}
          >
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
}
