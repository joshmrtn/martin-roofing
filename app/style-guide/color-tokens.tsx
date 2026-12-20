'use client';

import clsx from 'clsx';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { ColorToken } from '@/app/style-guide/read-tokens';

type Rgb = [number, number, number];
type Measured = Record<string, { value: string; rgb: Rgb }>;

/**
 * Colors derived in `@theme inline` have no CSS variable of their own, so
 * they are measured through their utility class instead.
 */
const DERIVED: Record<string, string> = {
  'brand-hover': 'bg-brand-hover',
  'brand-active': 'bg-brand-active',
};

type Pair = { fg: string; bg: string; kind: 'text' | 'ui' };

/** Text needs 4.5:1, control edges and the focus ring 3:1 (WCAG AA). */
const MIN_RATIO = { text: 4.5, ui: 3 };

/** The pairings the token comments in globals.css require. */
const PAIRS: Pair[] = [
  { fg: 'foreground', bg: 'background', kind: 'text' },
  { fg: 'foreground', bg: 'surface', kind: 'text' },
  { fg: 'fg-muted', bg: 'background', kind: 'text' },
  { fg: 'fg-muted', bg: 'surface', kind: 'text' },
  { fg: 'brand', bg: 'background', kind: 'text' },
  { fg: 'brand', bg: 'surface', kind: 'text' },
  { fg: 'brand-fg', bg: 'brand', kind: 'text' },
  { fg: 'brand-fg', bg: 'brand-hover', kind: 'text' },
  { fg: 'brand-fg', bg: 'brand-active', kind: 'text' },
  { fg: 'accent-fg', bg: 'accent', kind: 'text' },
  { fg: 'danger', bg: 'background', kind: 'text' },
  { fg: 'danger', bg: 'surface', kind: 'text' },
  { fg: 'success', bg: 'background', kind: 'text' },
  { fg: 'success', bg: 'surface', kind: 'text' },
  { fg: 'border', bg: 'background', kind: 'ui' },
  { fg: 'border', bg: 'surface', kind: 'ui' },
  { fg: 'focus', bg: 'background', kind: 'ui' },
  { fg: 'focus', bg: 'surface', kind: 'ui' },
];

/** Converts any CSS color the browser understands to 8-bit sRGB. */
function toRgb(ctx: CanvasRenderingContext2D, color: string): Rgb {
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return [r, g, b];
}

/** WCAG relative luminance. */
function luminance(rgb: Rgb) {
  const [r, g, b] = rgb.map((c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a: Rgb, b: Rgb) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

/** Paints `name` as a background, by variable or by its derived utility. */
function background(name: string): {
  className?: string;
  style?: CSSProperties;
} {
  return DERIVED[name]
    ? { className: DERIVED[name] }
    : { style: { backgroundColor: `var(--${name})` } };
}

/**
 * Measures every token as the browser resolves it, and measures again
 * whenever the stylesheet changes, so edits to globals.css show up live.
 */
function useMeasuredColors() {
  const probes = useRef<HTMLDivElement>(null);
  const [colors, setColors] = useState<Measured>({});

  useEffect(() => {
    const ctx = document
      .createElement('canvas')
      .getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    let frame = 0;
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const next: Measured = {};
        probes.current
          ?.querySelectorAll<HTMLElement>('[data-color]')
          .forEach((probe) => {
            const value = getComputedStyle(probe).backgroundColor;
            next[probe.dataset.color ?? ''] = { value, rgb: toRgb(ctx, value) };
          });
        setColors(next);
      });
    };
    measure();
    // Hot reload swaps stylesheets in <head>; a new one applies once loaded.
    const observer = new MutationObserver(measure);
    observer.observe(document.head, {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true,
    });
    document.addEventListener('load', measure, true);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener('load', measure, true);
    };
  }, []);

  return { probes, colors };
}

export function ColorTokens({ tokens }: { tokens: ColorToken[] }) {
  const { probes, colors } = useMeasuredColors();
  const names = [...tokens.map((t) => t.name), ...Object.keys(DERIVED)];

  return (
    <div className="flex flex-col gap-8">
      <div ref={probes} hidden>
        {names.map((name) => (
          <div key={name} data-color={name} {...background(name)} />
        ))}
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tokens.map(({ name, usage }) => (
          <li key={name} className="flex gap-3">
            <div
              className="size-16 shrink-0 rounded-md border border-border-muted"
              {...background(name)}
            />
            <div className="flex min-w-0 flex-col gap-1">
              <code className="font-mono text-sm font-semibold">--{name}</code>
              <p className="text-sm text-fg-muted">{usage}</p>
              <code className="font-mono text-xs text-fg-muted">
                {colors[name]?.value ?? '…'}
              </code>
            </div>
          </li>
        ))}
      </ul>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-fg-muted">
            <tr className="border-b border-border-muted">
              <th className="py-2 pr-4 font-medium">Sample</th>
              <th className="py-2 pr-4 font-medium">Foreground</th>
              <th className="py-2 pr-4 font-medium">Background</th>
              <th className="py-2 pr-4 font-medium">Ratio</th>
              <th className="py-2 pr-4 font-medium">Needs</th>
              <th className="py-2 font-medium">Result</th>
            </tr>
          </thead>
          <tbody>
            {PAIRS.map(({ fg, bg, kind }) => {
              const a = colors[fg]?.rgb;
              const b = colors[bg]?.rgb;
              const ratio = a && b ? contrastRatio(a, b) : undefined;
              const min = MIN_RATIO[kind];
              const { className, style } = background(bg);
              return (
                <tr
                  key={`${fg}/${bg}`}
                  className="border-b border-border-muted"
                >
                  <td className="py-2 pr-4">
                    <div
                      className={clsx(
                        'flex h-10 w-16 items-center justify-center rounded-md',
                        className
                      )}
                      style={style}
                    >
                      {kind === 'text' ? (
                        <span
                          className="font-semibold"
                          style={{ color: `var(--${fg})` }}
                        >
                          Aa
                        </span>
                      ) : (
                        <span
                          className="size-6 rounded-sm border-2"
                          style={{ borderColor: `var(--${fg})` }}
                        />
                      )}
                    </div>
                  </td>
                  <td className="py-2 pr-4 font-mono">{fg}</td>
                  <td className="py-2 pr-4 font-mono">{bg}</td>
                  <td className="py-2 pr-4 font-mono">
                    {ratio ? `${ratio.toFixed(2)}:1` : '…'}
                  </td>
                  <td className="py-2 pr-4 font-mono">
                    {min}:1 {kind === 'text' ? 'text' : 'edge'}
                  </td>
                  <td
                    className={clsx('py-2 font-semibold', {
                      'text-success': ratio && ratio >= min,
                      'text-danger': ratio && ratio < min,
                    })}
                  >
                    {ratio ? (ratio >= min ? 'Pass' : 'Fail') : '…'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
