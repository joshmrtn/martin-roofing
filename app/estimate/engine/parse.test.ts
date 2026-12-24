import { describe, expect, test } from 'vitest';
import { parseAnswers } from '@/app/estimate/engine/parse';
import type { Field } from '@/app/estimate/engine/types';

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

const valid = { area: '1500', material: 'fancy', posts: '2' };

/** The issue code for one field, or undefined if it parsed. */
function issueFor(raw: Record<string, string | undefined>, id: string) {
  const result = parseAnswers(fields, raw);
  return result.ok ? undefined : result.issues[id];
}

describe('parseAnswers', () => {
  test('turns valid form strings into typed answers', () => {
    expect(parseAnswers(fields, valid)).toEqual({
      ok: true,
      answers: { area: 1500, material: 'fancy', posts: 2 },
    });
  });

  describe('number fields', () => {
    test('accept thousands separators and spaces', () => {
      const result = parseAnswers(fields, { ...valid, area: ' 1,800 ' });

      expect(result).toMatchObject({ ok: true, answers: { area: 1800 } });
    });

    test.each([
      ['', 'required'],
      [undefined, 'required'],
      ['abc', 'notANumber'],
      ['99', 'tooSmall'],
      ['10001', 'tooBig'],
    ])('report %j as %s', (area, code) => {
      expect(issueFor({ ...valid, area }, 'area')).toBe(code);
    });
  });

  describe('choice fields', () => {
    test.each([
      [undefined, 'required'],
      ['gold', 'unknownOption'],
    ])('report %j as %s', (material, code) => {
      expect(issueFor({ ...valid, material }, 'material')).toBe(code);
    });
  });

  describe('count fields', () => {
    test.each([
      ['', 'required'],
      ['1.5', 'notAWholeNumber'],
      ['-1', 'tooSmall'],
      ['6', 'tooBig'],
    ])('report %j as %s', (posts, code) => {
      expect(issueFor({ ...valid, posts }, 'posts')).toBe(code);
    });
  });

  describe('toggle fields', () => {
    const toggles: readonly Field[] = [
      { kind: 'toggle', id: 'known', label: 'Known' },
    ];

    test.each([
      ['true', true],
      ['false', false],
    ])('turn %j into %j', (known, answer) => {
      expect(parseAnswers(toggles, { known })).toEqual({
        ok: true,
        answers: { known: answer },
      });
    });

    test.each([
      [undefined, 'required'],
      ['yes', 'unknownOption'],
    ])('report %j as %s', (known, code) => {
      expect(parseAnswers(toggles, { known })).toEqual({
        ok: false,
        issues: { known: code },
      });
    });
  });

  describe('fields shown for one answer', () => {
    const switched: readonly Field[] = [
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
      {
        kind: 'number',
        id: 'guess',
        label: 'Guess',
        min: 1,
        max: 10,
        default: 5,
        showWhen: { field: 'known', is: false },
      },
    ];

    test('skip a hidden field, even an invalid one', () => {
      expect(
        parseAnswers(switched, { known: 'false', size: 'abc', guess: '3' })
      ).toEqual({ ok: true, answers: { known: false, guess: 3 } });
    });

    test('check a shown field', () => {
      expect(
        parseAnswers(switched, { known: 'true', size: 'abc', guess: '3' })
      ).toEqual({ ok: false, issues: { size: 'notANumber' } });
    });
  });

  test('reports every field with a problem, not just the first', () => {
    const result = parseAnswers(fields, { area: 'abc', material: 'gold' });

    expect(result).toEqual({
      ok: false,
      issues: {
        area: 'notANumber',
        material: 'unknownOption',
        posts: 'required',
      },
    });
  });
});
