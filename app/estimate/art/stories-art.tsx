import { ArtFrame } from '@/app/estimate/art/art-frame';

/** A house of `stories` floors: stacked boxes, one per story. */
export function StoriesArt({ stories }: { stories: number }) {
  void stories;
  // TODO: Josh's drawing. Coordinates run 0 to 48, y downward.
  return <ArtFrame />;
}
