import { ArtFrame } from '@/app/estimate/art/art-frame';

/** A roof with `layers` layers of old shingles to tear off. */
export function LayersArt({ layers }: { layers: number }) {
  void layers;
  // TODO: Josh's drawing. Coordinates run 0 to 48, y downward.
  return <ArtFrame />;
}
