import clsx from 'clsx';
import Link from 'next/link';
import type { ComponentProps } from 'react';

/**
 * An inline link in running text. Always underlined, so color is never the
 * only sign that it can be clicked.
 */
export function TextLink({ className, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={clsx(
        `rounded-sm font-medium text-brand underline underline-offset-4
        hover:text-brand-hover hover:decoration-2`,
        'outline-focus focus-visible:outline-2 focus-visible:outline-offset-2',
        className
      )}
      {...props}
    />
  );
}
