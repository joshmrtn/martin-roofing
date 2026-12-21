import clsx from 'clsx';
import type { ComponentProps } from 'react';

/** Centers content at the site's reading width, with side padding. */
export function Container({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={clsx('mx-auto w-full max-w-6xl px-4 sm:px-6', className)}
      {...props}
    />
  );
}
