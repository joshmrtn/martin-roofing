/**
 * Reads what the export checks need out of the site's built HTML.
 *
 * These are regular expressions, not a full HTML parser. That holds up
 * because the HTML is React's own output: attribute values are always in
 * double quotes, and a `"` in text or a value is always written as `&quot;`.
 * They would not hold up on hand-written HTML.
 */

type Tag = { name: string; attributes: Map<string, string> };

const entities: Record<string, string> = {
  amp: '&',
  quot: '"',
  apos: "'",
  lt: '<',
  gt: '>',
};

function decode(value: string): string {
  return value.replace(
    /&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi,
    (match, hex?: string, dec?: string, name?: string) => {
      if (hex) return String.fromCodePoint(parseInt(hex, 16));
      if (dec) return String.fromCodePoint(parseInt(dec, 10));
      return entities[name?.toLowerCase() ?? ''] ?? match;
    }
  );
}

/** Every opening tag, skipping what's inside comments, scripts and styles. */
function readTags(html: string): Tag[] {
  const markup = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/(<(script|style)\b[^>]*>)[\s\S]*?<\/\2>/gi, '$1');

  return Array.from(
    markup.matchAll(
      /<([a-z][\w-]*)((?:\s+[^\s"'>/=]+(?:="[^"]*")?)*)\s*\/?>/gi
    ),
    ([, name, attributeText]) => ({
      name: name.toLowerCase(),
      attributes: new Map(
        Array.from(
          attributeText.matchAll(/([^\s"'>/=]+)(?:="([^"]*)")?/g),
          ([, key, value]) => [key.toLowerCase(), decode(value ?? '')]
        )
      ),
    })
  );
}

/** The href of every link a visitor can follow. */
export function pageLinks(html: string): string[] {
  return readTags(html).flatMap(({ name, attributes }) => {
    const href = attributes.get('href');
    return (name === 'a' || name === 'area') && href !== undefined
      ? [href]
      : [];
  });
}

/** The URLs in a srcset: each candidate is a URL, then an optional size. */
function srcsetUrls(srcset: string): string[] {
  return srcset
    .split(',')
    .map((candidate) => candidate.trim().split(/\s+/)[0])
    .filter((url) => url !== '');
}

/** The URLs in a style attribute's `url(...)` values. */
function styleUrls(style: string): string[] {
  return Array.from(
    style.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/g),
    ([, , url]) => url
  );
}

/**
 * Every URL the browser loads by itself: scripts, stylesheets, images and
 * their srcset candidates, preloads, and background images.
 */
export function assetUrls(html: string): string[] {
  return readTags(html).flatMap(({ name, attributes }) => {
    const urls: string[] = [];
    const src = attributes.get('src');
    if (src !== undefined) urls.push(src);
    for (const key of ['srcset', 'imagesrcset']) {
      const srcset = attributes.get(key);
      if (srcset !== undefined) urls.push(...srcsetUrls(srcset));
    }
    const href = attributes.get('href');
    if (name === 'link' && href !== undefined) urls.push(href);
    const style = attributes.get('style');
    if (style !== undefined) urls.push(...styleUrls(style));
    return urls;
  });
}

/** The ids of all elements, which a link's fragment can point at. */
export function elementIds(html: string): Set<string> {
  return new Set(
    readTags(html).flatMap(({ attributes }) => {
      const id = attributes.get('id');
      return id !== undefined ? [id] : [];
    })
  );
}

/**
 * The content of a meta tag, or undefined if the page has no such tag. Open
 * Graph tags are keyed by `property`, all others by `name`.
 */
export function metaContent(html: string, key: string): string | undefined {
  return readTags(html)
    .find(
      ({ name, attributes }) =>
        name === 'meta' &&
        (attributes.get('property') ?? attributes.get('name')) === key
    )
    ?.attributes.get('content');
}

/** Whether the page asks search engines not to index it. */
export function isNoindex(html: string): boolean {
  return readTags(html).some(
    ({ name, attributes }) =>
      name === 'meta' &&
      attributes.get('name')?.toLowerCase() === 'robots' &&
      (attributes.get('content') ?? '')
        .toLowerCase()
        .split(/[\s,]+/)
        .includes('noindex')
  );
}
