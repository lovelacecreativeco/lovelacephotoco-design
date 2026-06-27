import React from 'react';

/**
 * Lovelace Photo Co. — Text Field
 * Gold uppercase label over a cream input with linen border.
 * Focus = terracotta border + soft terracotta ring.
 */
export function Field({
  label,
  type = 'text',
  multiline = false,
  rows = 4,
  helper,
  id,
  style,
  inputStyle,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const fieldId = id || `f-${Math.random().toString(36).slice(2, 8)}`;
  const base = {
    fontFamily: 'var(--font-primary)',
    fontSize: 'var(--text-s)',
    fontWeight: 'var(--weight-regular)',
    color: 'var(--shade-800)',
    background: 'var(--base)',
    border: focus ? '1px solid var(--action)' : '1px solid var(--accent)',
    borderRadius: 'var(--radius-s)',
    padding: '9px 12px',
    width: '100%',
    boxSizing: 'border-box',
    transition: 'var(--transition)',
    boxShadow: focus ? '0 0 0 3px var(--action-trans-10)' : 'none',
    outline: 'none',
    resize: multiline ? 'vertical' : undefined,
    ...inputStyle,
  };
  const Control = multiline ? 'textarea' : 'input';
  return (
    <div style={{ ...style }}>
      {label && (
        <label
          htmlFor={fieldId}
          style={{
            fontFamily: 'var(--font-primary)',
            fontSize: 'var(--text-xs)',
            fontWeight: 'var(--weight-medium)',
            letterSpacing: 'var(--label-letter-spacing)',
            textTransform: 'uppercase',
            color: 'var(--secondary)',
            display: 'block',
            marginBottom: '5px',
          }}
        >
          {label}
        </label>
      )}
      <Control
        id={fieldId}
        type={multiline ? undefined : type}
        rows={multiline ? rows : undefined}
        style={base}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        {...rest}
      />
      {helper && (
        <span
          style={{
            fontFamily: 'var(--font-primary)',
            fontSize: '10px',
            fontWeight: 'var(--weight-light)',
            color: 'var(--shade-600)',
            display: 'block',
            marginTop: '5px',
          }}
        >
          {helper}
        </span>
      )}
    </div>
  );
}
