/**
 * Checks the built static export in `out/`, so mistakes that only show up
 * in the built site fail `pnpm check` instead of reaching visitors.
 * Run after `pnpm build` with `pnpm test:export`.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, test } from 'vitest';
import {
  calculatorId,
  calculatorPages,
  estimatePath,
} from '@/app/estimate/links';
import { site } from '@/app/site';
import {
  assetUrls,
  elementIds,
  isNoindex,
  metaContent,
  pageLinks,
} from '@/checks/html';
import { devRoute, fileRoute, resolveLocal, routeFile } from '@/checks/routes';

const outDir = 'out';

if (!existsSync(outDir)) {
  throw new Error(`No ${outDir}/ folder: run \`pnpm build\` first.`);
}

/** Every file under a folder, as paths relative to it with `/` separators. */
function listFiles(dir: string): string[] {
  return readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) =>
      relative(dir, join(entry.parentPath, entry.name)).replaceAll('\\', '/')
    );
}

const files = new Set(listFiles(outDir));

const htmlFiles = [...files].filter((file) => file.endsWith('.html')).sort();

const html = new Map(
  htmlFiles.map((file) => [file, readFileSync(join(outDir, file), 'utf8')])
);

/** The HTML file that serves a path, as Cloudflare finds it, or undefined. */
function pageAt(path: string): string | undefined {
  const file = path.slice(1);
  return [routeFile(path), `${file}/index.html`].find((candidate) =>
    html.has(candidate)
  );
}

/** Pages the site must always have. 404.html is served for missing paths. */
const expectedFiles = [routeFile('/'), routeFile(estimatePath), '404.html'];

describe('static export', () => {
  test('leaves out dev-only pages', () => {
    const devRoutes = listFiles('app')
      .map((file) => devRoute(`app/${file}`))
      .filter((route) => route !== null);
    const leaked = devRoutes.flatMap((route) => {
      const name = route.slice(1);
      return [...files].filter(
        (file) => file.startsWith(`${name}.`) || file.startsWith(`${name}/`)
      );
    });
    expect(leaked).toEqual([]);
  });

  test.each(expectedFiles)('has %s', (file) => {
    expect(html.has(file)).toBe(true);
  });

  test.each(calculatorPages)('%s has the calculator', (route) => {
    const file = routeFile(route);
    expect(html.has(file), `no page at ${route}`).toBe(true);
    expect(elementIds(html.get(file) ?? '')).toContain(calculatorId);
  });

  // Cloudflare reads this file to set response headers. A rule for a folder
  // that has moved does nothing, and nothing else would report it.
  test('has response header rules that match files', () => {
    expect(files).toContain('_headers');
    const folders = readFileSync(join(outDir, '_headers'), 'utf8')
      .split(/\r?\n/)
      .filter((line) => line.startsWith('/'))
      .map((path) => path.slice(1).replace(/\*$/, ''));
    expect(folders).not.toEqual([]);
    const unmatched = folders.filter(
      (folder) => ![...files].some((file) => file.startsWith(folder))
    );
    expect(unmatched).toEqual([]);
  });

  describe.each(htmlFiles)('%s', (file) => {
    const page = html.get(file) ?? '';
    const route = fileRoute(file);

    test('is marked noindex', () => {
      expect(isNoindex(page)).toBe(true);
    });

    test('has a link preview', () => {
      expect(metaContent(page, 'og:title')).toBeTruthy();
      expect(metaContent(page, 'og:description')).toBeTruthy();
      expect(metaContent(page, 'twitter:card')).toBe('summary_large_image');

      // Apps that show previews need the image's full URL.
      const image = metaContent(page, 'og:image') ?? '';
      expect(image).toMatch(/^https:/);
      const { origin, pathname } = new URL(image);
      expect(origin).toBe(site.url);
      expect(files).toContain(pathname.slice(1));
    });

    test('links only to pages and ids that exist', () => {
      const broken = pageLinks(page).flatMap((href) => {
        const target = resolveLocal(href, route);
        if (target === null) return [];
        const targetFile = pageAt(target.path);
        if (targetFile === undefined) return [`${href}: no page`];
        if (target.fragment === null) return [];
        const ids = elementIds(html.get(targetFile) ?? '');
        return ids.has(target.fragment) ? [] : [`${href}: no such id`];
      });
      expect(broken).toEqual([]);
    });

    test('loads only files that exist', () => {
      const missing = assetUrls(page).filter((url) => {
        const target = resolveLocal(url, route);
        return target !== null && !files.has(target.path.slice(1));
      });
      expect(missing).toEqual([]);
    });
  });
});
