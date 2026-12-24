import { describe, expect, test } from 'vitest';
import { formatRange, initialValues } from '@/app/estimate/format';
import type { Field } from '@/app/estimate/engine/types';

describe('formatRange', () => {
  test('shows whole dollars with an en dash between', () => {
    expect(formatRange({ low: 9500, high: 15_500 })).toBe('$9,500–$15,500');
  });

  test('rounds the ends outward to whole hundreds', () => {
    expect(formatRange({ low: 1149.5, high: 2201 }, 100)).toBe('$1,100–$2,300');
  });
});

describe('initialValues', () => {
  test('gives each field its default as a string, counts 0, toggles off', () => {
    const fields: readonly Field[] = [
      {
        kind: 'number',
        id: 'area',
        label: 'Area',
        min: 1,
        max: 9,
        default: 5,
      },
      {
        kind: 'choice',
        id: 'material',
        label: 'Material',
        options: [{ id: 'basic', label: 'Basic' }],
        default: 'basic',
      },
      { kind: 'count', id: 'posts', label: 'Posts', max: 3 },
      { kind: 'toggle', id: 'known', label: 'Known' },
    ];

    expect(initialValues(fields)).toEqual({
      area: '5',
      material: 'basic',
      posts: '0',
      known: 'false',
    });
  });
});
