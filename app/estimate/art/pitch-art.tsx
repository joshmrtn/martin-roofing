import { useId } from 'react';

import { ArtFrame } from '@/app/estimate/art/art-frame';

/** A roof at a low, medium or steep pitch. */
export function PitchArt({ pitch }: { pitch: 'low' | 'medium' | 'steep' }) {
  // Each PitchArt on the page needs its own gradient id.
  const wallFadeId = useId();

  const roofHeights = { low: 5, medium: 12, steep: 17 };
  const roofHeight = roofHeights[pitch];

  const houseWidth = 30;
  const houseSideHeight = 10;

  // Where the walls start to fade (0 = at the roof, 1 = at the bottom).
  const wallFadeStart = 0;
  const wallEndOpacity = 0;

  // Center the tallest drawing, roof and walls together, in the frame.
  const tallestRoof = roofHeights.steep;
  const roofBase = (48 - tallestRoof - houseSideHeight) / 2 + tallestRoof;
  const roofEave = 3;

  const xOffset = (48 - houseWidth) / 2;

  const wallTop =
    roofBase - (roofEave * roofHeight) / (houseWidth / 2 + roofEave);
  const wallBottom = roofBase + houseSideHeight;

  return (
    <ArtFrame>
      <defs>
        {/*
          userSpaceOnUse: the gradient uses the drawing's own coordinates. The
          default sizes it to each shape's bounding box, which a vertical line
          doesn't have (zero width), so the line wouldn't show at all.
        */}
        <linearGradient
          id={wallFadeId}
          gradientUnits="userSpaceOnUse"
          x1={0}
          y1={wallTop}
          x2={0}
          y2={wallBottom}
        >
          <stop offset={wallFadeStart} stopColor="currentColor" />
          <stop
            offset={1}
            stopColor="currentColor"
            stopOpacity={wallEndOpacity}
          />
        </linearGradient>
      </defs>
      {/* Roof shape */}
      <polyline
        points={`${xOffset - roofEave},${roofBase}
${xOffset + houseWidth / 2},${roofBase - roofHeight}
${xOffset + houseWidth + roofEave},${roofBase}
`}
      />
      {/* House sides */}
      <line
        x1={xOffset}
        y1={wallTop}
        x2={xOffset}
        y2={wallBottom}
        stroke={`url(#${wallFadeId})`}
      />
      <line
        x1={xOffset + houseWidth}
        y1={wallTop}
        x2={xOffset + houseWidth}
        y2={wallBottom}
        stroke={`url(#${wallFadeId})`}
      />
    </ArtFrame>
  );
}
