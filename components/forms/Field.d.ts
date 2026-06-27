import * as React from 'react';

/**
 * Labelled text field (input or textarea). Gold uppercase label, cream fill,
 * linen border, terracotta focus ring. Use for all contact/inquiry forms.
 */
export interface FieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'style'> {
  /** Gold uppercase label above the control. */
  label?: React.ReactNode;
  type?: string;
  /** Render a textarea instead of an input. */
  multiline?: boolean;
  rows?: number;
  /** Muted helper text below the field. */
  helper?: React.ReactNode;
  style?: React.CSSProperties;
  inputStyle?: React.CSSProperties;
}

export function Field(props: FieldProps): React.ReactElement;
