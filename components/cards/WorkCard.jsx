import React from 'react';
import { Tag } from '../core/Tag.jsx';

/**
 * Lovelace Photo Co. — Work / Wedding Card
 * Full-bleed image on top (staggered heights in a grid), meta below:
 * Odibee couple name + gold date/location. Optional "Featured" corner badge.
 */
export function WorkCard({
  image,
  couple,
  location,
  date,
  featured = false,
  height = 280,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return (
    <a
      style={{
        display: 'block',
        textDecoration: 'none',
        background: 'var(--base)',
        cursor: 'pointer',
        ...style,
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...rest}
    >
      <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '2px' }}>
        <div
          style={{
            height: `${height}px`,
            background: image
              ? `url(${image}) center/cover no-repeat`
              : 'linear-gradient(135deg, var(--secondary-light), var(--primary-light))',
            transform: hover ? 'scale(1.04)' : 'scale(1)',
            transition: 'transform 0.6s ease',
          }}
        />
        {featured && (
          <div style={{ position: 'absolute', top: 10, right: 10 }}>
            <Tag variant="action">Featured</Tag>
          </div>
        )}
      </div>
      <div style={{ padding: '14px 2px 0' }}>
        <h3
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '20px',
            fontWeight: 'var(--weight-regular)',
            color: hover ? 'var(--action)' : 'var(--shade-900)',
            margin: 0,
            lineHeight: 1.05,
            transition: 'var(--transition)',
          }}
        >
          {couple}
        </h3>
        <p
          style={{
            fontFamily: 'var(--font-primary)',
            fontSize: '10px',
            fontWeight: 'var(--weight-medium)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--secondary)',
            margin: '6px 0 0',
          }}
        >
          {[location, date].filter(Boolean).join('  ·  ')}
        </p>
      </div>
    </a>
  );
}
