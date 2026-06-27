import * as React from 'react';

/**
 * Full-row clickable radio for the pricing → contact package selector.
 * Selected state shows a terracotta border and warm blush (#FAF1E8) fill.
 */
export interface PackageOptionProps {
  /** Radio group name (shared across options). */
  name?: string;
  value?: string;
  /** Odibee package name. */
  title?: React.ReactNode;
  /** Right-aligned terracotta price. */
  price?: React.ReactNode;
  description?: React.ReactNode;
  selected?: boolean;
  onSelect?: (value?: string) => void;
  style?: React.CSSProperties;
}

export function PackageOption(props: PackageOptionProps): React.ReactElement;
