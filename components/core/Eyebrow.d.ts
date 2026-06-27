import * as React from 'react';

/**
 * Gold uppercase kicker that introduces a section, always above the headline.
 * Optional 28px gold rule divider beneath.
 */
export interface EyebrowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Show the 28px gold rule divider underneath. */
  rule?: boolean;
  /** Override the gold color (e.g. on dark sections). */
  color?: string;
  children?: React.ReactNode;
}

export function Eyebrow(props: EyebrowProps): React.ReactElement;
