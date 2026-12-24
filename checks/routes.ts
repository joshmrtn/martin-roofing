/**
 * Maps between the site's routes and the files of its static export, which
 * writes `/` as `index.html` and `/estimate` as `estimate.html`.
 */

/** The export's HTML file for a route, relative to the export folder. */
export function routeFile(route: string): string {
  return route === '/' ? 'index.html' : `${route.slice(1)}.html`;
}

/** The route of one of the export's HTML files. */
export function fileRoute(file: string): string {
  const path = file.replaceAll('\\', '/').replace(/\.html$/, '');
  return path === 'index' ? '/' : `/${path}`;
}

/**
 * The route of a dev-only page (`page.dev.tsx`), or null for any other file.
 * Route groups such as `(dev)` aren't part of the route.
 */
export function devRoute(appFile: string): string | null {
  const parts = appFile.replaceAll('\\', '/').split('/');
  if (parts[0] !== 'app' || parts.at(-1) !== 'page.dev.tsx') return null;
  const segments = parts
    .slice(1, -1)
    .filter((segment) => !/^\(.*\)$/.test(segment));
  return `/${segments.join('/')}`;
}

/** A URL on this site: the path it points to and its fragment, if any. */
export type LocalUrl = { path: string; fragment: string | null };

// Only resolves against it; never fetched.
const origin = 'https://export.invalid';

/**
 * Where a URL on the page at `fromRoute` points, or null if it leaves the
 * site (another host, or a scheme such as tel: or data:).
 */
export function resolveLocal(url: string, fromRoute: string): LocalUrl | null {
  const resolved = new URL(url, origin + fromRoute);
  if (resolved.origin !== origin) return null;
  return {
    path: decodeURIComponent(resolved.pathname),
    fragment: url.includes('#')
      ? decodeURIComponent(resolved.hash.slice(1))
      : null,
  };
}
