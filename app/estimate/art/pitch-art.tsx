import { ArtFrame } from '@/app/estimate/art/art-frame';

/** A roof at a low, medium or steep pitch. */
export function PitchArt({ pitch }: { pitch: 'low' | 'medium' | 'steep' }) {
  void pitch;
  // TODO: Josh's drawing. Coordinates run 0 to 48, y downward.
  return <ArtFrame />;
}
