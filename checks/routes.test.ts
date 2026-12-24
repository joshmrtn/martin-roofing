import { describe, expect, test } from 'vitest';
import { devRoute, fileRoute, resolveLocal, routeFile } from '@/checks/routes';

describe('routeFile', () => {
  test('gives index.html for the home page', () => {
    expect(routeFile('/')).toBe('index.html');
  });

  test('gives <route>.html for other pages', () => {
    expect(routeFile('/estimate')).toBe('estimate.html');
    expect(routeFile('/a/b')).toBe('a/b.html');
  });
});

describe('fileRoute', () => {
  test('is the inverse of routeFile', () => {
    expect(fileRoute('index.html')).toBe('/');
    expect(fileRoute('estimate.html')).toBe('/estimate');
    expect(fileRoute('a/b.html')).toBe('/a/b');
  });

  test('accepts Windows separators', () => {
    expect(fileRoute('a\\b.html')).toBe('/a/b');
  });
});

describe('devRoute', () => {
  test('gives the route of a dev-only page', () => {
    expect(devRoute('app/style-guide/page.dev.tsx')).toBe('/style-guide');
    expect(devRoute('app\\style-guide\\page.dev.tsx')).toBe('/style-guide');
  });

  test('leaves route groups out of the route', () => {
    expect(devRoute('app/(dev)/tools/page.dev.tsx')).toBe('/tools');
  });

  test('gives / for a dev-only home page', () => {
    expect(devRoute('app/page.dev.tsx')).toBe('/');
  });

  test('is null for other files', () => {
    expect(devRoute('app/estimate/page.tsx')).toBeNull();
    expect(devRoute('app/style-guide/read-tokens.ts')).toBeNull();
  });
});

describe('resolveLocal', () => {
  test('is null for links that leave the site', () => {
    expect(resolveLocal('https://example.com/', '/')).toBeNull();
    expect(resolveLocal('//example.com/a.js', '/')).toBeNull();
    expect(resolveLocal('tel:+19785550142', '/')).toBeNull();
    expect(resolveLocal('mailto:a@example.com', '/')).toBeNull();
    expect(resolveLocal('data:image/png;base64,AAAA', '/')).toBeNull();
  });

  test('splits a path from its fragment and drops the query', () => {
    expect(resolveLocal('/estimate?area=1500#calculator', '/')).toEqual({
      path: '/estimate',
      fragment: 'calculator',
    });
  });

  test('resolves a bare fragment to the current page', () => {
    expect(resolveLocal('#calculator', '/estimate')).toEqual({
      path: '/estimate',
      fragment: 'calculator',
    });
  });

  test('keeps an empty fragment, which points nowhere', () => {
    expect(resolveLocal('#', '/')).toEqual({ path: '/', fragment: '' });
  });

  test('gives null as the fragment when there is none', () => {
    expect(resolveLocal('/', '/estimate')).toEqual({
      path: '/',
      fragment: null,
    });
  });

  test('resolves relative paths against the current page', () => {
    expect(resolveLocal('b', '/a/page')).toEqual({
      path: '/a/b',
      fragment: null,
    });
  });

  test('decodes escaped characters in the path', () => {
    expect(resolveLocal('/a%20b.webp', '/')).toEqual({
      path: '/a b.webp',
      fragment: null,
    });
  });
});
