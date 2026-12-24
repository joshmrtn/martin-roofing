import clsx from 'clsx';
import Link from 'next/link';
import type { ComponentProps } from 'react';

type ButtonStyle = {
  /** `primary` for the one main action in a view, `secondary` for the rest. */
  variant?: 'primary' | 'secondary';
  size?: 'md' | 'lg';
};

function buttonClasses(
  { variant = 'primary', size = 'md' }: ButtonStyle,
  className?: string
) {
  return clsx(
    `inline-flex items-center justify-center gap-2 rounded-md font-semibold
    transition-colors`,
    'outline-focus focus-visible:outline-2 focus-visible:outline-offset-2',
    'disabled:pointer-events-none disabled:opacity-50',
    {
      // Raised, with a top highlight; pressing sinks it into the page.
      [`bg-brand text-brand-fg shadow-sm inset-shadow-highlight
      hover:bg-brand-hover active:bg-brand-active active:shadow-none
      active:inset-shadow-sm`]: variant === 'primary',
      [`border border-border bg-background text-foreground shadow-xs
      hover:bg-surface active:shadow-none active:inset-shadow-xs`]:
        variant === 'secondary',
    },
    {
      'h-10 px-4 text-sm': size === 'md',
      'h-12 px-6 text-base': size === 'lg',
    },
    className
  );
}

type ButtonProps = ComponentProps<'button'> & ButtonStyle;

/** A button for actions on the page. Defaults to `type="button"`. */
export function Button({
  variant,
  size,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size }, className)}
      {...props}
    />
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & ButtonStyle;

type ButtonAnchorProps = ComponentProps<'a'> & ButtonStyle;

/**
 * A plain `<a>` styled as a button, for links that leave the site's routes
 * (`tel:`, other sites) and for jumps within the page (`#id`): Next's
 * router ignores a click on the hash already in the URL, while the browser
 * jumps every time. Use `ButtonLink` for pages on this site.
 */
export function ButtonAnchor({
  variant,
  size,
  className,
  ...props
}: ButtonAnchorProps) {
  return (
    <a className={buttonClasses({ variant, size }, className)} {...props} />
  );
}

/** A link styled as a button, for actions that go to another page. */
export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={buttonClasses({ variant, size }, className)} {...props} />
  );
}
