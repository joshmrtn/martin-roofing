import clsx from 'clsx';
import { useId, type ComponentProps } from 'react';

type InputProps = Omit<ComponentProps<'input'>, 'id'> & {
  label: string;
  /** Helper text shown under the field. */
  hint?: string;
  /** Marks the field invalid and explains why. Wins over `success`. */
  error?: string;
  /** Confirms the value is valid. */
  success?: string;
};

/**
 * A labeled text field. The hint and the error or success message are tied
 * to the input with `aria-describedby`, so screen readers announce them.
 */
export function Input({
  label,
  hint,
  error,
  success,
  className,
  ...props
}: InputProps) {
  const id = useId();
  const hintId = `${id}-hint`;
  const messageId = `${id}-message`;
  const message = error ?? success;
  const describedBy =
    [hint && hintId, message && messageId].filter(Boolean).join(' ') ||
    undefined;

  return (
    <div className={clsx('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={clsx(
          `h-10 w-full rounded-md border bg-background px-3 text-foreground
          inset-shadow-sm placeholder:text-fg-muted`,
          'outline-focus focus-visible:outline-2 focus-visible:outline-offset-2',
          'disabled:cursor-not-allowed disabled:opacity-50',
          {
            'border-danger': error,
            'border-success': !error && success,
            'border-border': !error && !success,
          }
        )}
        {...props}
      />
      {hint && (
        <p id={hintId} className="text-sm text-fg-muted">
          {hint}
        </p>
      )}
      {message && (
        <p
          id={messageId}
          className={clsx('text-sm font-medium', {
            'text-danger': error,
            'text-success': !error,
          })}
        >
          {message}
        </p>
      )}
    </div>
  );
}
