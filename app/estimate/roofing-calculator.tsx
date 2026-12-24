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
import { estimatePath } from '@/app/estimate/links';
import { roofing } from '@/app/estimate/roofing';
import { InfoDialog } from '@/app/ui/info-dialog';

/**
 * The roofing calculator: the client entry point that hands the roofing
 * config to the generic calculator. Its home is `/estimate`; `embedded`
 * places it on another page, under that page's section heading, where it
 * leaves the URL alone and shares links to `/estimate`.
 */
export function RoofingCalculator({
  embedded = false,
}: {
  embedded?: boolean;
}) {
  return (
    <Calculator
      config={roofing}
      sharePath={estimatePath}
      keepInUrl={!embedded}
      headingLevel={embedded ? 3 : 2}
      extras={{
        summary: 'Do you have chimneys or skylights?',
        fields: ['chimneys', 'skylights'],
      }}
      disclaimer={
        <>
          This price is an estimate only: a real quote requires seeing your
          actual roof.{' '}
          <InfoDialog
            trigger="Learn more about how our estimates work."
            title="How Our Estimates Work"
          >
            <p>
              The calculator uses your living area and number of stories to
              estimate roof area, unless you enter it yourself. Steeper roofs
              use more material and take more work, so they lead to a higher
              price range.
            </p>
            <p>
              The price is only a range because material prices, the season, and
              the condition of your roof deck can all change the final price.
              The calculator also leaves out attached garages, rotted boards
              found during tear-off, permits, and unusual roof shapes.
            </p>
            <p>
              A real quote happens after an inspection so we can give you a more
              accurate answer.
            </p>
          </InfoDialog>
        </>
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
