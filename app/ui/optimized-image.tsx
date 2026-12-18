import type { StaticImageData } from 'next/image';
import ExportedImage, {
  type ExportedImageProps,
} from 'next-image-export-optimizer';

type OptimizedImageProps = Omit<ExportedImageProps, 'src'> & {
  /**
   * A statically imported image, so its dimensions and blur placeholder are
   * known at build time.
   */
  src: StaticImageData;
};

/**
 * The site's image component: next-image-export-optimizer's ExportedImage
 * with project defaults.
 *
 * - Only static imports are accepted as `src`; string paths are rejected by
 *   the type checker.
 * - Optimized variants only exist after `pnpm build`, so in development the
 *   original file is served directly instead of requesting missing variants.
 * - `sizes` defaults to "auto", letting the browser pick a variant from the
 *   rendered width of lazy-loaded images. Callers can still pass their own.
 */
export default function OptimizedImage({
  sizes = 'auto',
  unoptimized = process.env.NODE_ENV === 'development',
  ...props
}: OptimizedImageProps) {
  return <ExportedImage {...props} sizes={sizes} unoptimized={unoptimized} />;
}
