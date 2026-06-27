import * as React from 'react';

/**
 * Wedding/portfolio card — full-bleed image with a slow zoom on hover,
 * Odibee couple name and gold meta below. Stagger `height` across a grid.
 *
 * @startingPoint section="Cards" subtitle="Portfolio wedding card" viewport="320x360"
 */
export interface WorkCardProps extends React.HTMLAttributes<HTMLAnchorElement> {
  /** Image URL (cover-fit). Falls back to a warm gradient. */
  image?: string;
  couple?: React.ReactNode;
  location?: React.ReactNode;
  date?: React.ReactNode;
  /** Show the terracotta "Featured" corner badge. */
  featured?: boolean;
  /** Image height in px — vary across a grid for the staggered look. */
  height?: number;
}

export function WorkCard(props: WorkCardProps): React.ReactElement;
