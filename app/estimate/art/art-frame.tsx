import clsx from 'clsx';
import type { ReactNode } from 'react';

type ArtFrameProps = {
  /** The drawing, in a 48 × 48 grid. Leave empty for a dashed placeholder. */
  children?: ReactNode;
  className?: string;
};

/**
 * The shared canvas for the calculator's line art, so every drawing matches:
 * a 48 × 48 `viewBox`, no fill, and a 2-unit stroke in `currentColor`, which
 * follows the text color, so the art uses the color tokens.
 */
export function ArtFrame({ children, className }: ArtFrameProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={clsx('size-12 text-fg-muted', className)}
    >
      {children ?? (
        <rect
          x={1}
          y={1}
          width={46}
          height={46}
          rx={2}
          strokeWidth={1}
          strokeDasharray="4 3"
        />
      )}
    </svg>
  );
}
