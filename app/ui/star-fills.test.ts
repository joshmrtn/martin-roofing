import { describe, expect, test } from 'vitest';

import { starFills } from '@/app/ui/star-fills';

describe('starFills', () => {
  test('fills whole stars up to the rating', () => {
    expect(starFills(3, 5)).toEqual([1, 1, 1, 0, 0]);
  });

  test('fills part of the star the rating falls in', () => {
    expect(starFills(4.9, 5)).toEqual([1, 1, 1, 1, 0.9]);
  });

  test('stays between empty and full', () => {
    expect(starFills(-1, 3)).toEqual([0, 0, 0]);
    expect(starFills(7, 3)).toEqual([1, 1, 1]);
  });
});
