'use client';

import asphaltPhoto from '@/public/images/material-asphalt.jpg';
import cedarPhoto from '@/public/images/material-cedar.jpg';
import metalPhoto from '@/public/images/material-metal.jpg';
import slatePhoto from '@/public/images/material-slate.jpg';
import { LayersArt } from '@/app/estimate/art/layers-art';
import { MaterialPhoto } from '@/app/estimate/art/material-photo';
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
        material: {
          asphalt: <MaterialPhoto src={asphaltPhoto} />,
          metal: <MaterialPhoto src={metalPhoto} />,
          cedar: <MaterialPhoto src={cedarPhoto} />,
          slate: <MaterialPhoto src={slatePhoto} />,
        },
        layers: {
          '1': <LayersArt layers={1} />,
          '2': <LayersArt layers={2} />,
        },
      }}
    />
  );
}
