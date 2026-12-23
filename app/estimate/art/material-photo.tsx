import type { ComponentProps } from 'react';

import { OptimizedImage } from '@/app/ui/optimized-image';

type MaterialPhotoProps = {
  /** A statically imported photo, as `OptimizedImage` requires. */
  src: ComponentProps<typeof OptimizedImage>['src'];
};

/**
 * A close-up photo of a roofing material, the same size as the line art.
 * The option's label already names the material, so the photo's alt is empty
 * on purpose: screen readers would otherwise say the name twice.
 */
export function MaterialPhoto({ src }: MaterialPhotoProps) {
  return (
    <OptimizedImage
      src={src}
      alt=""
      className="size-12 rounded-sm object-cover"
    />
  );
}
