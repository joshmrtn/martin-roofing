import { describe, expect, test } from 'vitest';
import { estimate } from '@/app/estimate/engine/estimate';
import type { EstimateConfig } from '@/app/estimate/engine/types';

/**
 * A small made-up trade with round numbers, so every expected price can be
 * worked out by hand: 100 sq ft is one unit.
 */
const config: EstimateConfig = {
  fields: [
    {
      kind: 'number',
      id: 'area',
      label: 'Area',
      min: 100,
      max: 10_000,
      default: 1000,
    },
    {
      kind: 'choice',
      id: 'material',
      label: 'Material',
      options: [
        { id: 'basic', label: 'Basic' },
        { id: 'fancy', label: 'Fancy' },
      ],
      default: 'basic',
    },
    {
      kind: 'choice',
      id: 'removal',
      label: 'Removal',
      options: [
        { id: 'none', label: 'None' },
        { id: 'old', label: 'Old surface' },
      ],
      default: 'none',
    },
    { kind: 'count', id: 'posts', label: 'Posts', max: 5 },
    {
      kind: 'choice',
      id: 'height',
      label: 'Height',
      options: [
        { id: 'low', label: 'Low' },
        { id: 'tall', label: 'Tall' },
      ],
      default: 'low',
    },
  ],
  quantity: (answers) => answers.number('area') / 100,
  quantityLabel: 'Size',
  describeQuantity: (units) => `${units} units`,
  perUnit: [
    {
      field: 'material',
      label: 'Material',
      prices: {
        basic: { low: 100, high: 200 },
        fancy: { low: 300, high: 500 },
      },
    },
    {
      field: 'removal',
      label: 'Removal',
      prices: { none: { low: 0, high: 0 }, old: { low: 10, high: 20 } },
    },
  ],
  multipliers: [],
  addOns: [],
  roundTo: 1,
};

describe('estimate', () => {
  test('prices each unit of quantity at the chosen option', () => {
    const result = estimate(config, {
      area: 1000,
      material: 'fancy',
      removal: 'none',
    });

    expect(result.quantity).toBe(10);
    expect(result).toMatchObject({ low: 3000, high: 5000 });
  });

  test("describes the quantity in the config's words, from the answers", () => {
    const described: EstimateConfig = {
      ...config,
      describeQuantity: (units, answers) =>
        `${units} units of ${answers.choice('material')}`,
    };

    expect(
      estimate(described, { area: 1000, material: 'fancy', removal: 'none' })
        .quantityText
    ).toBe('10 units of fancy');
  });

  test('adds up the per-unit prices, one line each', () => {
    const result = estimate(config, {
      area: 1000,
      material: 'basic',
      removal: 'old',
    });

    expect(result).toMatchObject({ low: 1100, high: 2200 });
    expect(result.lines).toEqual([
      { field: 'material', amount: { low: 1000, high: 2000 } },
      { field: 'removal', amount: { low: 100, high: 200 } },
    ]);
  });

  describe('add-ons', () => {
    const withPosts: EstimateConfig = {
      ...config,
      addOns: [{ field: 'posts', label: 'Posts', each: { low: 50, high: 80 } }],
    };

    test('price each one counted', () => {
      const result = estimate(withPosts, {
        area: 1000,
        material: 'basic',
        removal: 'none',
        posts: 3,
      });

      expect(result).toMatchObject({ low: 1150, high: 2240 });
      expect(result.lines).toContainEqual({
        field: 'posts',
        amount: { low: 150, high: 240 },
      });
    });

    test('leave no line when none are counted', () => {
      const result = estimate(withPosts, {
        area: 1000,
        material: 'basic',
        removal: 'none',
        posts: 0,
      });

      expect(result.lines.map((line) => line.field)).not.toContain('posts');
    });
  });

  test('scales every line by the chosen multiplier', () => {
    const tall: EstimateConfig = {
      ...config,
      addOns: [{ field: 'posts', label: 'Posts', each: { low: 50, high: 80 } }],
      multipliers: [{ field: 'height', factors: { low: 1, tall: 1.5 } }],
    };

    const result = estimate(tall, {
      area: 1000,
      material: 'basic',
      removal: 'none',
      posts: 2,
      height: 'tall',
    });

    expect(result).toMatchObject({ low: 1650, high: 3240 });
    expect(result.lines).toEqual([
      { field: 'material', amount: { low: 1500, high: 3000 } },
      { field: 'removal', amount: { low: 0, high: 0 } },
      { field: 'posts', amount: { low: 150, high: 240 } },
    ]);
  });

  describe('toggles', () => {
    // Doubles the size while on, so the quantity shows which way it read.
    const doubled: EstimateConfig = {
      ...config,
      fields: [
        ...config.fields,
        { kind: 'toggle', id: 'double', label: 'Double' },
      ],
      quantity: (answers) =>
        (answers.number('area') / 100) * (answers.toggle('double') ? 2 : 1),
    };
    const answers = { area: 1000, material: 'basic', removal: 'none' };

    test.each([
      [false, 10],
      [true, 20],
    ])('can be read by the quantity (%j)', (double, quantity) => {
      expect(estimate(doubled, { ...answers, double }).quantity).toBe(quantity);
    });

    test('fail loudly when the answer is not a boolean', () => {
      expect(() =>
        estimate(doubled, { ...answers, double: 'true' })
      ).toThrowError(/double/);
    });
  });

  describe('fails loudly, instead of returning NaN, when', () => {
    test('an answer is missing', () => {
      expect(() =>
        estimate(config, { area: 1000, material: 'basic' })
      ).toThrowError(/removal/);
    });

    test('an answer has the wrong type', () => {
      expect(() =>
        estimate(config, { area: '1000', material: 'basic', removal: 'none' })
      ).toThrowError(/area/);
    });

    test('a price table has no entry for the chosen option', () => {
      const gap: EstimateConfig = {
        ...config,
        perUnit: [
          {
            field: 'material',
            label: 'Material',
            prices: { basic: config.perUnit[0].prices.basic },
          },
        ],
      };

      expect(() =>
        estimate(gap, { area: 1000, material: 'fancy', removal: 'none' })
      ).toThrowError(/material.*fancy/);
    });
  });

  describe('rounding', () => {
    const answers = { area: 1234, material: 'basic', removal: 'none' };

    test('widens the range to the next multiples out', () => {
      // Unrounded: 1234 to 2468.
      const result = estimate({ ...config, roundTo: 500 }, answers);

      expect(result).toMatchObject({ low: 1000, high: 2500 });
    });

    test('leaves exact multiples alone', () => {
      const result = estimate(
        { ...config, roundTo: 500 },
        { ...answers, area: 1000 }
      );

      expect(result).toMatchObject({ low: 1000, high: 2000 });
    });

    test('ignores floating-point noise', () => {
      // The high end, 200 × (25 × 1.1), is 5500.000000000001 in floating
      // point, which a plain Math.ceil would push up to 5600.
      const result = estimate(
        {
          ...config,
          multipliers: [{ field: 'height', factors: { low: 1, tall: 1.1 } }],
          roundTo: 100,
        },
        { ...answers, area: 2500, height: 'tall' }
      );

      expect(result).toMatchObject({ low: 2700, high: 5500 });
    });
  });
});
