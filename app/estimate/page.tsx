import type { Metadata } from 'next';
import aerialImage from '@/public/images/aerial-roof.jpg';
import { Container } from '@/app/ui/container';
import { OptimizedImage } from '@/app/ui/optimized-image';

export const metadata: Metadata = {
  title: 'Free Estimate',
};

/** The estimate page. The calculator is still to come. */
export default function Estimate() {
  return (
    <Container
      className="grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-2"
    >
      <div className="flex flex-col gap-4">
        <h1 className="text-4xl font-bold tracking-tight">Free Estimate</h1>
        <p className="text-fg-muted">Estimate calculator coming soon</p>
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
    </Container>
  );
}
