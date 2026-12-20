import { readFileSync } from 'node:fs';
import path from 'node:path';

export type ColorToken = { name: string; usage: string };

/**
 * The color tokens in `:root` of globals.css, each with the comment above it,
 * read from the file itself so the style guide can't drift from it.
 */
export function readColorTokens(): ColorToken[] {
  const css = readFileSync(path.join(process.cwd(), 'app/globals.css'), 'utf8');
  const root = css.match(/:root\s*\{([\s\S]*?)\n\}/)?.[1] ?? '';
  // A comment, then a custom property with an oklch value. Non-color
  // properties (such as the lightness shifts) are skipped.
  const tokens = root.matchAll(/\/\*([^*]*)\*\/\s*--([\w-]+):\s*oklch\(/g);
  return [...tokens].map(([, usage, name]) => ({
    name,
    usage: usage.trim().replace(/\s+/g, ' '),
  }));
}
