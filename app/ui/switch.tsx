import clsx from 'clsx';
import type { ComponentProps } from 'react';

type SwitchProps = Omit<ComponentProps<'input'>, 'type' | 'role'> & {
  label: string;
};

/**
 * On or off, taking effect at once. A native checkbox with `role="switch"`,
 * so screen readers announce it as a switch that's on or off, and Space
 * flips it. The checkbox is visually hidden; the track and thumb after it
 * follow its state, and the whole label is the click target.
 */
export function Switch({ label, className, ...props }: SwitchProps) {
  return (
    <label
      className={clsx(
        'inline-flex w-fit cursor-pointer items-center gap-3',
        className
      )}
    >
      <input
        type="checkbox"
        role="switch"
        className="peer sr-only"
        {...props}
      />
      <span
        aria-hidden
        className={clsx(
          `relative h-6 w-11 shrink-0 rounded-full border border-border
          bg-background inset-shadow-sm`,
          'peer-checked:border-brand peer-checked:bg-brand',
          `outline-focus peer-focus-visible:outline-2
          peer-focus-visible:outline-offset-2`,
          // The thumb: the 3:1 border color while off, so the switch can be
          // found; slides only when motion is welcome.
          `after:absolute after:top-0.5 after:left-0.5 after:size-4.5
          after:rounded-full after:bg-border after:shadow-sm
          motion-safe:after:transition-transform`,
          'peer-checked:after:translate-x-5 peer-checked:after:bg-brand-fg'
        )}
      />
      <span className="text-sm font-medium text-foreground">{label}</span>
    </label>
  );
}
