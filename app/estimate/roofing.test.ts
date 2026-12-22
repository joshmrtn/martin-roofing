import { describe, expect, test } from 'vitest';
import { estimate } from '@/app/estimate/engine/estimate';
import { parseAnswers } from '@/app/estimate/engine/parse';
import type { ChoiceField } from '@/app/estimate/engine/types';
import { initialValues } from '@/app/estimate/format';
import { roofing } from '@/app/estimate/roofing';

/** A house with nothing extra, to change one answer at a time. */
const colonial = {
  livingArea: 1800,
  stories: '2',
  pitch: 'medium',
  material: 'asphalt',
  layers: '1',
  chimneys: 1,
  skylights: 0,
};

describe('roofing estimate', () => {
  // The sample houses Josh approved with the prices (calculator plan).
  test.each([
    ['an 1,800 sq ft colonial', colonial, 9500, 15_500],
    [
      'a 1,500 sq ft ranch',
      { ...colonial, livingArea: 1500, stories: '1' },
      15_000,
      24_000,
    ],
    [
      'a steep 2,400 sq ft house with two layers and two skylights',
      {
        ...colonial,
        livingArea: 2400,
        pitch: 'steep',
        layers: '2',
        skylights: 2,
      },
      20_500,
      34_000,
    ],
    [
      'the colonial in metal',
      { ...colonial, material: 'metal' },
      16_000,
      24_500,
    ],
    [
      'a steep 2,800 sq ft cedar house with two chimneys and a skylight',
      {
        ...colonial,
        livingArea: 2800,
        pitch: 'steep',
        material: 'cedar',
        chimneys: 2,
        skylights: 1,
      },
      32_000,
      51_000,
    ],
    [
      'a steep 3,200 sq ft slate house with two chimneys',
      {
        ...colonial,
        livingArea: 3200,
        pitch: 'steep',
        material: 'slate',
        chimneys: 2,
      },
      65_500,
      100_500,
    ],
  ])('prices %s', (_, answers, low, high) => {
    expect(estimate(roofing, answers)).toMatchObject({ low, high });
  });

  test('measures the colonial at about 12 squares', () => {
    expect(estimate(roofing, colonial).quantity).toBeCloseTo(12, 1);
  });

  test('sizes a steep roof by the 10/12 rise-over-run factor', () => {
    // 900 sq ft footprint × 1.15 overhang × √(1 + (10/12)²), in squares.
    const expected = (900 * 1.15 * Math.hypot(1, 10 / 12)) / 100;
    expect(
      estimate(roofing, { ...colonial, pitch: 'steep' }).quantity
    ).toBeCloseTo(expected, 1);
  });

  test('describes the roof size in square feet, to the nearest 100', () => {
    expect(roofing.describeQuantity(12.006)).toBe('About 1,200 sq ft');
    expect(roofing.describeQuantity(24.76)).toBe('About 2,500 sq ft');
  });
});

describe('roofing config', () => {
  const choices = roofing.fields.filter(
    (field): field is ChoiceField => field.kind === 'choice'
  );

  /** Every way to answer the choice fields, with the colonial's numbers. */
  const combinations = choices.reduce<Record<string, string | number>[]>(
    (sets, field) =>
      sets.flatMap((set) =>
        field.options.map((option) => ({ ...set, [field.id]: option.id }))
      ),
    [colonial]
  );

  test('prices every combination of choices, low below high', () => {
    for (const answers of combinations) {
      const result = estimate(roofing, answers);
      expect(result.low, JSON.stringify(answers)).toBeLessThan(result.high);
    }
  });

  test('accepts its own starting values', () => {
    expect(parseAnswers(roofing.fields, initialValues(roofing.fields)).ok).toBe(
      true
    );
  });
});
