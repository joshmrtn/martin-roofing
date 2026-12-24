import type { Metadata } from 'next';
import aerialImage from '@/public/images/aerial-roof.jpg';
import { calculatorId } from '@/app/estimate/links';
import { RoofingCalculator } from '@/app/estimate/roofing-calculator';
import { Container } from '@/app/ui/container';
import { OptimizedImage } from '@/app/ui/optimized-image';

export const metadata: Metadata = {
  title: 'Free Estimate',
};

/** The estimate page: a short intro, then the calculator. */
export default function Estimate() {
  return (
    <Container className="flex flex-col gap-16 py-16 sm:py-24">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-bold tracking-tight">Free Estimate</h1>
          <p className="text-lg text-fg-muted">
            Need a ballpark estimate for a new roof? Our calculator can help!
            Using your home's square footage, we can instantly price it out.
          </p>
        </div>
        {/* Above the fold, so it loads right away instead of lazily. A whole
            roof seen from above, since the estimate starts from roof size. It
            only sets the mood, so its alt is empty on purpose: screen readers
            skip it. */}
        <OptimizedImage
          src={aerialImage}
          alt=""
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 72rem) 532px, (min-width: 64rem) 50vw, 100vw"
          className="aspect-4/3 h-auto w-full rounded-lg object-cover"
        />
      </div>
      {/* The target of the site's "Free Estimate" buttons on this page. */}
      <div id={calculatorId} className="scroll-mt-8">
        <RoofingCalculator />
      </div>
    </Container>
  );
}
