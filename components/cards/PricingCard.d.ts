import * as React from 'react';

/**
 * Transparent-pricing package card. Featured variant gets a terracotta header band,
 * full terracotta border, soft shadow, and a filled CTA. Gold ✦ checklist markers.
 *
 * @startingPoint section="Cards" subtitle="Pricing package card" viewport="340x520"
 */
export interface PricingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name?: React.ReactNode;
  /** Big Odibee price, e.g. "$5,400". */
  price?: React.ReactNode;
  /** Small suffix after the price, e.g. "starting". */
  cadence?: React.ReactNode;
  /** Mr Dafoe script blurb. */
  blurb?: React.ReactNode;
  /** Checklist items (gold ✦ marker each). */
  features?: React.ReactNode[];
  /** Highlight as the most-booked package. */
  featured?: boolean;
  badge?: React.ReactNode;
  ctaLabel?: React.ReactNode;
  onSelect?: (name?: React.ReactNode) => void;
}

export function PricingCard(props: PricingCardProps): React.ReactElement;
