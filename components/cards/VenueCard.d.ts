import * as React from 'react';

/**
 * Horizontal venue card: 80px square image left, gold eyebrow + Odibee title +
 * muted body right. Hairline linen border.
 */
export interface VenueCardProps extends React.HTMLAttributes<HTMLDivElement> {
  image?: string;
  /** Gold uppercase kicker (e.g. region). */
  kicker?: React.ReactNode;
  title?: React.ReactNode;
  body?: React.ReactNode;
}

export function VenueCard(props: VenueCardProps): React.ReactElement;
