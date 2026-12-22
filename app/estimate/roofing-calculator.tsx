'use client';

import { ArtFrame } from '@/app/estimate/art/art-frame';
import { LayersArt } from '@/app/estimate/art/layers-art';
import { PitchArt } from '@/app/estimate/art/pitch-art';
import { StoriesArt } from '@/app/estimate/art/stories-art';
import { Calculator } from '@/app/estimate/calculator';
import { roofing } from '@/app/estimate/roofing';

/**
 * The roofing calculator: the client entry point that hands the roofing
 * config to the generic calculator.
 */
export function RoofingCalculator() {
  return (
    <Calculator
      config={roofing}
      extras={{
        summary: 'Do you have chimneys or skylights?',
        fields: ['chimneys', 'skylights'],
      }}
      disclaimer={
        // TODO: link "Learn more about how our estimates work." once there's
        // a page or section to send it to.
        'This price is an estimate only: a real quote requires seeing your actual roof.'
      }
      optionArt={{
        stories: {
          '1': <StoriesArt stories={1} />,
          '2': <StoriesArt stories={2} />,
          '3': <StoriesArt stories={3} />,
        },
        pitch: {
          low: <PitchArt pitch="low" />,
          medium: <PitchArt pitch="medium" />,
          steep: <PitchArt pitch="steep" />,
        },
        // TODO: close-up photo thumbnails of each material (Josh's picks),
        // through OptimizedImage, with CREDITS.md entries.
        material: {
          asphalt: <ArtFrame />,
          metal: <ArtFrame />,
          cedar: <ArtFrame />,
          slate: <ArtFrame />,
        },
        layers: {
          '1': <LayersArt layers={1} />,
          '2': <LayersArt layers={2} />,
        },
      }}
    />
  );
}
