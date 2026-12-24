import { roundOutward } from '@/app/estimate/engine/range';
import type { Field, Range } from '@/app/estimate/engine/types';

const dollars = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

/**
 * A range as whole dollars, such as "$9,500–$15,500". The ends are first
 * rounded outward to a multiple of `roundTo`.
 */
export function formatRange(range: Range, roundTo = 1): string {
  const { low, high } = roundOutward(range, roundTo);
  return `${dollars.format(low)}–${dollars.format(high)}`;
}

/**
 * The form's starting values: each field's default, 0 for counts, and off
 * for toggles.
 */
export function initialValues(
  fields: readonly Field[]
): Record<string, string> {
  return Object.fromEntries(
    fields.map((field) => [
      field.id,
      field.kind === 'count'
        ? '0'
        : field.kind === 'toggle'
          ? 'false'
          : String(field.default),
    ])
  );
}
