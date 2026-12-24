import { calculatorId } from '@/app/estimate/links';
import { RoofingCalculator } from '@/app/estimate/roofing-calculator';
import { Section } from '@/app/ui/section';

/** The roofing calculator, so visitors see a price without leaving home. */
export function Estimate() {
  return (
    <Section id={calculatorId} title="Free Estimate">
      <RoofingCalculator embedded />
    </Section>
  );
}
