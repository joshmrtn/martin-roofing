import { ArtFrame } from '@/app/estimate/art/art-frame';

/**
 * A roof with `layers` layers of old shingles to tear off, in an exploded side
 * view: each layer floats a little above the one below, so they can be counted.
 */
export function LayersArt({ layers }: { layers: number }) {
  const deckWidth = 42;
  const xOffset = (48 - deckWidth) / 2;

  // One shingle, side on: thick at its lower edge, tapering to nothing.
  const shingleWidth = 14;
  const shingleThickness = 6;
  const layerGap = 4;

  // The roof deck: the boards the shingles are nailed to.
  const deckThickness = 4;

  // Center the tallest drawing; every layer count shares the same deck.
  const maxLayers = 2;
  const stackHeight =
    maxLayers * shingleThickness + (maxLayers - 1) * layerGap + deckThickness;
  const deckY = (48 + stackHeight) / 2 - deckThickness;

  // A 1-wide line centered on a whole number covers two half pixels and blurs;
  // half a unit over, it covers exactly one.
  const thin = 0.5;

  return (
    <ArtFrame>
      {/* Deck: thin top and bottom, so the shingles stand out against it. */}
      <line
        x1={xOffset}
        y1={deckY + thin}
        x2={xOffset + deckWidth}
        y2={deckY + thin}
        strokeWidth={1}
      />
      <line
        x1={xOffset}
        y1={deckY + deckThickness - thin}
        x2={xOffset + deckWidth}
        y2={deckY + deckThickness - thin}
        strokeWidth={1}
      />
      {/* Deck ends: full width, so they meet the shingles' outer edges. */}
      <line x1={xOffset} y1={deckY} x2={xOffset} y2={deckY + deckThickness} />
      <line
        x1={xOffset + deckWidth}
        y1={deckY}
        x2={xOffset + deckWidth}
        y2={deckY + deckThickness}
      />
      {Array.from({ length: layers }, (_, layer) => {
        // Each layer up is shifted half a shingle and one shingle shorter,
        // so its seams fall between the seams below, like real shingles.
        const rowX = xOffset + (layer * shingleWidth) / 2;
        const shingles = deckWidth / shingleWidth - layer;
        const baseY = deckY - layer * (shingleThickness + layerGap);
        const points = rowPoints(
          rowX,
          baseY,
          shingles,
          shingleWidth,
          shingleThickness
        );
        // The first layer sits on the deck, whose top edge is its bottom
        // edge; the floating layers above draw their own.
        return layer === 0 ? (
          <polyline key={layer} points={points} />
        ) : (
          <polygon key={layer} points={points} />
        );
      })}
    </ArtFrame>
  );
}

/**
 * The outline of a row of `count` shingles whose bottom edge starts at `x, y`:
 * a sawtooth on top, each tooth thick on the left (the downhill side) and thin
 * on the right. As a `polygon`, it closes along the bottom edge.
 */
function rowPoints(
  x: number,
  y: number,
  count: number,
  width: number,
  thickness: number
): string {
  const points: string[] = [];
  for (let i = 0; i < count; i++) {
    const left = x + i * width;
    points.push(`${left},${y}`, `${left},${y - thickness}`);
  }
  points.push(`${x + count * width},${y}`);
  return points.join(' ');
}
