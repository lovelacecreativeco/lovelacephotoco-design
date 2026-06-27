import * as React from 'react';

/**
 * Brand button — the only saturated CTA on the page.
 * Primary (terracotta) leads; outline/ghost support; dark for light sections; inverse on terracotta bg.
 *
 * @startingPoint section="Core" subtitle="Five brand button variants" viewport="700x200"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. Gold is never a primary button. */
  variant?: 'primary' | 'outline' | 'ghost' | 'dark' | 'inverse';
  /** Size scale. */
  size?: 's' | 'm' | 'l';
  /** Render as an anchor instead of a button. */
  href?: string;
  disabled?: boolean;
  children?: React.ReactNode;
}

export function Button(props: ButtonProps): React.ReactElement;
