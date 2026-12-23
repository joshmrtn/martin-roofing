import clsx from 'clsx';
import Link from 'next/link';
import type { ComponentProps } from 'react';

function textLinkClasses(className?: string) {
  return clsx(
    `rounded-sm font-medium text-brand underline underline-offset-4
    hover:text-brand-hover hover:decoration-2`,
    'outline-focus focus-visible:outline-2 focus-visible:outline-offset-2',
    className
  );
}

/**
 * An inline link in running text. Always underlined, so color is never the
 * only sign that it can be clicked.
 */
export function TextLink({ className, ...props }: ComponentProps<typeof Link>) {
  return <Link className={textLinkClasses(className)} {...props} />;
}

/**
 * A plain `<a>` styled as `TextLink`, for links that leave the site's routes
 * (`tel:`, other sites).
 */
export function TextAnchor({ className, ...props }: ComponentProps<'a'>) {
  return <a className={textLinkClasses(className)} {...props} />;
}

/**
 * A `<button>` styled as `TextLink`, for an action inside running text, such
 * as opening a dialog. Defaults to `type="button"`.
 */
export function TextButton({
  className,
  type = 'button',
  ...props
}: ComponentProps<'button'>) {
  return (
    <button
      type={type}
      className={textLinkClasses(clsx('cursor-pointer', className))}
      {...props}
    />
  );
}
