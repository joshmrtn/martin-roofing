import { describe, expect, test } from 'vitest';
import type { Field } from '@/app/estimate/engine/types';
import {
  hrefWithQuery,
  queryFromAnswers,
  valuesFromQuery,
} from '@/app/estimate/query';

const fields: readonly Field[] = [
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
  { kind: 'count', id: 'posts', label: 'Posts', max: 5 },
];

const defaults = { area: '1000', material: 'basic', posts: '0' };

const read = (query: string) =>
  valuesFromQuery(fields, new URLSearchParams(query));

describe('valuesFromQuery', () => {
  test('gives the defaults for an empty query', () => {
    expect(read('')).toEqual(defaults);
  });

  test('takes every valid value from the query', () => {
    expect(read('area=2400&material=fancy&posts=2')).toEqual({
      area: '2400',
      material: 'fancy',
      posts: '2',
    });
  });

  test('keeps the defaults for fields the query leaves out', () => {
    expect(read('material=fancy')).toEqual({ ...defaults, material: 'fancy' });
  });

  test.each([
    ['area=abc', 'a number that is not one'],
    ['area=5', 'a number out of range'],
    ['material=gold', 'an unknown option'],
    ['posts=1.5', 'a count that is not whole'],
    ['area=', 'an empty value'],
  ])('falls back to the default for %s (%s)', (query) => {
    expect(read(query)).toEqual(defaults);
  });

  test('drops a bad value without losing the good ones', () => {
    expect(read('area=abc&material=fancy&posts=2')).toEqual({
      area: '1000',
      material: 'fancy',
      posts: '2',
    });
  });

  test('ignores keys that are not fields', () => {
    expect(read('utm_source=email&material=fancy')).toEqual({
      ...defaults,
      material: 'fancy',
    });
  });
});

describe('queryFromAnswers', () => {
  test('is empty when every answer is its default', () => {
    expect(
      queryFromAnswers(fields, { area: 1000, material: 'basic', posts: 0 })
    ).toBe('');
  });

  test('lists only the answers that differ from their defaults', () => {
    expect(
      queryFromAnswers(fields, { area: 2400, material: 'basic', posts: 2 })
    ).toBe('area=2400&posts=2');
  });

  test('round-trips through valuesFromQuery', () => {
    const query = queryFromAnswers(fields, {
      area: 1800,
      material: 'fancy',
      posts: 3,
    });

    expect(read(query)).toEqual({
      area: '1800',
      material: 'fancy',
      posts: '3',
    });
  });
});

describe('a toggle that shows a field', () => {
  const switched: readonly Field[] = [
    ...fields,
    { kind: 'toggle', id: 'known', label: 'Known' },
    {
      kind: 'number',
      id: 'size',
      label: 'Size',
      min: 1,
      max: 10,
      default: 5,
      showWhen: { field: 'known', is: true },
    },
  ];
  const base = { area: 1000, material: 'basic', posts: 0 };

  test('leaves the toggle and its hidden field out while it is off', () => {
    expect(queryFromAnswers(switched, { ...base, known: false })).toBe('');
  });

  test('lists the toggle and the shown field while it is on', () => {
    expect(queryFromAnswers(switched, { ...base, known: true, size: 8 })).toBe(
      'known=true&size=8'
    );
  });

  test('round-trips through valuesFromQuery', () => {
    const query = queryFromAnswers(switched, { ...base, known: true, size: 8 });

    expect(valuesFromQuery(switched, new URLSearchParams(query))).toEqual({
      ...defaults,
      known: 'true',
      size: '8',
    });
  });

  test('keeps the default for a hidden field the query sets badly', () => {
    expect(valuesFromQuery(switched, new URLSearchParams('size=abc'))).toEqual({
      ...defaults,
      known: 'false',
      size: '5',
    });
  });
});

describe('hrefWithQuery', () => {
  test('adds the query after a "?"', () => {
    expect(hrefWithQuery('/estimate', 'area=2400')).toBe('/estimate?area=2400');
  });

  test('leaves off the "?" for an empty query', () => {
    expect(hrefWithQuery('/estimate', '')).toBe('/estimate');
  });
});
