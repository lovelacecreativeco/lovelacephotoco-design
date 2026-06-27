import * as React from 'react';

/**
 * The signature section opener: gold eyebrow + rule, Odibee headline,
 * optional Mr Dafoe script sub-line. Composes Eyebrow.
 *
 * @startingPoint section="Core" subtitle="Eyebrow + headline + script opener" viewport="700x240"
 */
export interface SectionHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Gold uppercase kicker. */
  eyebrow?: React.ReactNode;
  /** Odibee Sans headline (terracotta, or cream on dark). */
  title?: React.ReactNode;
  /** Optional Mr Dafoe script sub-line. */
  script?: React.ReactNode;
  align?: 'left' | 'center';
  /** Recolor for espresso/dark backgrounds. */
  onDark?: boolean;
}

export function SectionHeader(props: SectionHeaderProps): React.ReactElement;
