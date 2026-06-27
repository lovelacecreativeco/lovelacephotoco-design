import * as React from 'react';

/**
 * Drag-to-scroll row of instant-camera photos — white Instax frames with the
 * thick bottom lip, alternating tilt, overlap, and Mr Dafoe handwritten captions.
 * The "instant photos" Swiper moment. Hovering a frame straightens & lifts it.
 *
 * @startingPoint section="Media" subtitle="Instant-photo drag strip" viewport="900x340"
 */
export interface InstaxStripProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Photos with handwritten captions. */
  photos?: { image?: string; caption?: React.ReactNode }[];
  /** Tune contrast for a dark/espresso band. */
  onDark?: boolean;
}

export function InstaxStrip(props: InstaxStripProps): React.ReactElement;
