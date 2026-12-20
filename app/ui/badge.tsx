import clsx from 'clsx';
import type { ComponentProps } from 'react';

/** A short label that asks to be noticed. Not clickable. */
export function Badge({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      className={clsx(
        `inline-flex items-center rounded-full bg-accent px-2.5 py-0.5 text-xs
        font-semibold text-accent-fg`,
        className
      )}
      {...props}
    />
  );
}
