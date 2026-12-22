import type { Range } from './types';

/**
 * Snaps an amount to whole cents. Floating-point math leaves noise such as
 * 5500.000000000001, which rounding up would turn into the next step.
 */
function toCents(amount: number): number {
  return Math.round(amount * 100) / 100;
}

/**
 * Widens a range to multiples of `step`, low down and high up, so rounding
 * never makes it narrower.
 */
export function roundOutward(range: Range, step: number): Range {
  return {
    low: Math.floor(toCents(range.low) / step) * step,
    high: Math.ceil(toCents(range.high) / step) * step,
  };
}
