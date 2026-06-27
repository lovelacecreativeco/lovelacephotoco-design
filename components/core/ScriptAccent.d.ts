import * as React from 'react';

/**
 * Mr Dafoe script accent line. Romantic sub-lines only — never a standalone headline,
 * never nav/body/buttons/labels.
 */
export interface ScriptAccentProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: 's' | 'm' | 'l';
  /** Defaults to warm brown; use gold or cream on dark. */
  color?: string;
  children?: React.ReactNode;
}

export function ScriptAccent(props: ScriptAccentProps): React.ReactElement;
