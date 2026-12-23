import { ArtFrame } from '@/app/estimate/art/art-frame';

/** A house of `stories` floors: stacked boxes, one per story. */
export function StoriesArt({ stories }: { stories: number }) {
  const floorHeight = 9;
  const baseOffset = 35;
  const houseWidth = 30;
  const xOffset = (48 - houseWidth) / 2;

  const roofBase = baseOffset - (stories - 1) * floorHeight;
  const roofEave = 3;
  const roofHeight = 13;

  const doorXOffset = 5;
  const doorWidth = 3;
  const doorFloorFraction = 0.7;
  const doorHeight = floorHeight * doorFloorFraction;
  const doorY = baseOffset + floorHeight * (1 - doorFloorFraction);

  return (
    <ArtFrame>
      <rect
        x={xOffset + doorXOffset}
        y={doorY}
        width={doorWidth}
        height={doorHeight}
        strokeWidth={1}
      ></rect>
      <rect
        x={xOffset}
        y={roofBase}
        width={houseWidth}
        height={floorHeight * stories}
      />
      {Array.from({ length: stories - 1 }, (_, i) => (
        <line
          key={i}
          x1={xOffset}
          y1={baseOffset - floorHeight * i}
          x2={xOffset + houseWidth}
          y2={baseOffset - floorHeight * i}
          strokeWidth={1}
        />
      ))}
      <polygon
        points={`${xOffset - roofEave},${roofBase}
${xOffset + houseWidth + roofEave},${roofBase}
${xOffset + houseWidth / 2},${roofBase - roofHeight}`}
      />
    </ArtFrame>
  );
}
