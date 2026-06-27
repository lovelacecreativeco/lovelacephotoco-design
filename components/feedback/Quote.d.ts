import * as React from 'react';

/**
 * Testimonial — Mr Dafoe quote over a giant ghost quotemark, gold rule,
 * spaced-caps attribution. Defaults to the dark espresso section treatment.
 *
 * @startingPoint section="Feedback" subtitle="Testimonial block" viewport="700x320"
 */
export interface QuoteProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  /** Spaced-caps attribution (couple names). */
  author?: React.ReactNode;
  /** Muted suffix after the author (venue, date). */
  meta?: React.ReactNode;
  /** Dark espresso treatment (default) vs light. */
  onDark?: boolean;
  align?: 'center' | 'left';
}

export function Quote(props: QuoteProps): React.ReactElement;
