import * as React from 'react';

/**
 * Espresso card with a 3px terracotta top accent — feature callouts, process steps.
 * Cream heading, gold/cream-muted body. Optional big Odibee step number.
 */
export interface DarkCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Big terracotta Odibee step number, e.g. "01". */
  step?: React.ReactNode;
  title?: React.ReactNode;
  body?: React.ReactNode;
  children?: React.ReactNode;
}

export function DarkCard(props: DarkCardProps): React.ReactElement;
