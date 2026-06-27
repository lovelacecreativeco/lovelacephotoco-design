import * as React from 'react';

/**
 * Pill tag/badge. Dark = identity (LGBTQ+ owned), gold = info (Booking 2026),
 * action = highlight (Featured), neutral = default.
 */
export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'dark' | 'gold' | 'action' | 'neutral';
  children?: React.ReactNode;
}

export function Tag(props: TagProps): React.ReactElement;
