import React from 'react';

/**
 * Lovelace Photo Co. — Package Option
 * Full-row clickable radio for the pricing → contact package selector.
 * Selected = terracotta border + warm blush fill.
 */
export function PackageOption({
  name = 'package',
  value,
  title,
  price,
  description,
  selected = false,
  onSelect,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const active = selected || hover;
  return (
    <label
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-s)',
        padding: 'var(--space-s) var(--space-m)',
        border: active ? '1px solid var(--action)' : '1px solid var(--accent)',
        borderRadius: 'var(--radius-s)',
        background: selected ? '#FAF1E8' : 'var(--base)',
        cursor: 'pointer',
        transition: 'var(--transition)',
        ...style,
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...rest}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={selected}
        onChange={() => onSelect && onSelect(value)}
        style={{ accentColor: 'var(--action)', width: '15px', height: '15px', flex: 'none' }}
      />
      <span style={{ flex: 1 }}>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '18px',
            color: 'var(--shade-900)',
            display: 'block',
            lineHeight: 1.1,
          }}
        >
          {title}
        </span>
        {description && (
          <span
            style={{
              fontFamily: 'var(--font-primary)',
              fontSize: '11px',
              fontWeight: 'var(--weight-light)',
              color: 'var(--shade-600)',
              display: 'block',
              marginTop: '3px',
            }}
          >
            {description}
          </span>
        )}
      </span>
      {price && (
        <span
          style={{
            fontFamily: 'var(--font-primary)',
            fontSize: 'var(--text-s)',
            fontWeight: 'var(--weight-semi)',
            color: 'var(--action)',
            whiteSpace: 'nowrap',
          }}
        >
          {price}
        </span>
      )}
    </label>
  );
}
