/**
 * How full each of `count` stars is for `rating`, from 0 (empty) to 1 (full),
 * rounded to hundredths so floating-point noise (4.9 - 4) doesn't leak out.
 */
export function starFills(rating: number, count: number): number[] {
  return Array.from({ length: count }, (_, index) => {
    const fill = Math.min(Math.max(rating - index, 0), 1);
    return Math.round(fill * 100) / 100;
  });
}
