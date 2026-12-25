import { describe, expect, test } from 'vitest';
import {
  assetUrls,
  elementIds,
  isNoindex,
  metaContent,
  pageLinks,
} from '@/checks/html';

describe('pageLinks', () => {
  test('finds the href of every link', () => {
    const html =
      '<a href="/estimate">Estimate</a> <a class="x" href="#calculator">Go</a>';
    expect(pageLinks(html)).toEqual(['/estimate', '#calculator']);
  });

  test('decodes entities in the href', () => {
    expect(pageLinks('<a href="/estimate?a=1&amp;b=2">x</a>')).toEqual([
      '/estimate?a=1&b=2',
    ]);
  });

  test('skips stylesheet and preload links', () => {
    const html =
      '<link rel="stylesheet" href="/_next/a.css"/><a href="/">Home</a>';
    expect(pageLinks(html)).toEqual(['/']);
  });

  test('ignores markup inside scripts', () => {
    const html = '<script>document.write(\'<a href="/gone">\')</script>';
    expect(pageLinks(html)).toEqual([]);
  });

  test('ignores markup inside comments', () => {
    expect(pageLinks('<!-- <a href="/gone">x</a> -->')).toEqual([]);
  });
});

describe('assetUrls', () => {
  test('finds src and stylesheet hrefs', () => {
    const html =
      '<script src="/_next/a.js"></script><link rel="stylesheet" href="/_next/a.css"/>';
    expect(assetUrls(html)).toEqual(['/_next/a.js', '/_next/a.css']);
  });

  test('finds every candidate in srcset and imagesrcset, in any case', () => {
    const html =
      '<img srcSet="/a-16.webp 16w, /a-32.webp 32w" src="/a-32.webp"/>' +
      '<link rel="preload" as="image" imageSrcSet="/b-384.webp 384w, /b-640.webp 640w"/>';
    expect(assetUrls(html).sort()).toEqual([
      '/a-16.webp',
      '/a-32.webp',
      '/a-32.webp',
      '/b-384.webp',
      '/b-640.webp',
    ]);
  });

  test('finds url() in style attributes', () => {
    const html =
      '<img style="color:transparent;background-image:url(&quot;/blur-10.webp&quot;)"/>';
    expect(assetUrls(html)).toEqual(['/blur-10.webp']);
  });
});

describe('elementIds', () => {
  test('collects every id', () => {
    const html = '<main id="main"><section id="calculator"></section></main>';
    expect(elementIds(html)).toEqual(new Set(['main', 'calculator']));
  });

  test('does not mistake data-id for id', () => {
    expect(elementIds('<div data-id="x"></div>')).toEqual(new Set());
  });
});

describe('metaContent', () => {
  test('finds a tag by its property, as Open Graph tags are written', () => {
    const html = '<meta property="og:title" content="Nuts &amp; Bolts"/>';
    expect(metaContent(html, 'og:title')).toBe('Nuts & Bolts');
  });

  test('finds a tag by its name', () => {
    const html = '<meta name="twitter:card" content="summary"/>';
    expect(metaContent(html, 'twitter:card')).toBe('summary');
  });

  test('is undefined without the tag', () => {
    const html = '<meta property="og:image:width" content="1200"/>';
    expect(metaContent(html, 'og:image')).toBeUndefined();
  });
});

describe('isNoindex', () => {
  test('is true with a robots noindex meta tag', () => {
    expect(isNoindex('<meta name="robots" content="noindex"/>')).toBe(true);
  });

  test('accepts noindex among other robots values', () => {
    expect(isNoindex('<meta name="robots" content="noindex, nofollow"/>')).toBe(
      true
    );
  });

  test('is false without one', () => {
    expect(isNoindex('<meta name="description" content="noindex"/>')).toBe(
      false
    );
    expect(isNoindex('<meta name="robots" content="index"/>')).toBe(false);
  });
});
