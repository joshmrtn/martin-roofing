import clsx from 'clsx';
import type { ReactNode } from 'react';

type RadioOption = {
  value: string;
  label: string;
  /** A small picture above the label. Decorative: hidden from readers. */
  art?: ReactNode;
};

type RadioGroupProps = {
  legend: string;
  /** Shared by the radios, so the browser treats them as one group. */
  name: string;
  options: readonly RadioOption[];
  value: string;
  onChange(value: string): void;
  className?: string;
};

/**
 * Pick one of a few options. Native radios in a `<fieldset>`: arrow keys move
 * between options, and screen readers announce the legend and the count.
 * Each option is a tile, art above the radio and its label; the whole tile is
 * the click target.
 */
export function RadioGroup({
  legend,
  name,
  options,
  value,
  onChange,
  className,
}: RadioGroupProps) {
  return (
    <fieldset className={clsx('flex flex-col gap-1.5', className)}>
      <legend className="mb-1.5 text-sm font-medium text-foreground">
        {legend}
      </legend>
      {/* On phones, a grid: three options share one row instead of leaving
          one alone on the second; others pair up. From sm up, fixed-width
          tiles in a row, so tiles line up across groups. */}
      <div
        className={clsx(
          'grid gap-2 sm:flex sm:flex-wrap',
          options.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
        )}
      >
        {options.map((option) => (
          <label
            key={option.value}
            className={clsx(
              `flex cursor-pointer flex-col items-center gap-3 rounded-md border
              border-border bg-background p-3 text-foreground sm:w-36`,
              `has-checked:border-brand has-checked:ring-1
              has-checked:ring-brand`,
              `outline-focus has-focus-visible:outline-2
              has-focus-visible:outline-offset-2`
            )}
          >
            {option.art && (
              <span aria-hidden className="shrink-0">
                {option.art}
              </span>
            )}
            <span className="flex items-center gap-2 sm:gap-3">
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
                className="size-4 shrink-0 accent-brand
                  focus-visible:outline-none"
              />
              <span className="text-sm font-medium">{option.label}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
