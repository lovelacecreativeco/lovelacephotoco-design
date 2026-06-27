import * as React from 'react';

/**
 * Espresso proof bar — terracotta Odibee numbers, gold spaced-caps labels,
 * divided by hairline gold rules.
 */
export interface StatBarProps extends React.HTMLAttributes<HTMLDivElement> {
  stats?: { value: React.ReactNode; label: React.ReactNode }[];
}

export function StatBar(props: StatBarProps): React.ReactElement;
