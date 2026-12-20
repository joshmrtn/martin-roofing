import clsx from 'clsx';
import type { ComponentProps } from 'react';

/** A block that sits on the page: a raised surface with a quiet edge. */
export function Card({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={clsx(
        'rounded-lg border border-border-muted bg-surface p-6 shadow-sm',
        className
      )}
      {...props}
    />
  );
}
