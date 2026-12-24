import heroImage from '@/public/images/hero-roofs.jpg';
import { site } from '@/app/site';
import { calculatorId } from '@/app/estimate/links';
import { ButtonAnchor } from '@/app/ui/button';
import { Container } from '@/app/ui/container';
import { OptimizedImage } from '@/app/ui/optimized-image';

/** The first screen: what the business does, and the two ways to act. */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="py-16 sm:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <h1
            id="hero-heading"
            className="text-4xl font-bold tracking-tight sm:text-5xl"
          >
            A Roof Over Your Head
          </h1>
          <p className="text-lg text-fg-muted">
            A new roof buys peace of mind for years to come.
          </p>
          <div className="flex flex-wrap gap-4">
            <ButtonAnchor href={`#${calculatorId}`} size="lg">
              Free Estimate
            </ButtonAnchor>
            <ButtonAnchor href={site.phone.href} variant="secondary" size="lg">
              {site.phone.display}
            </ButtonAnchor>
          </div>
        </div>
        {/* Above the fold, so it loads right away instead of lazily. Cropped
            to 4:3 from the right, which keeps the turret in frame. The photo
            only sets the mood (the text carries the message), so its alt is
            empty on purpose: screen readers skip it. */}
        <OptimizedImage
          src={heroImage}
          alt=""
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 72rem) 532px, (min-width: 64rem) 50vw, 100vw"
          className="aspect-4/3 h-auto w-full rounded-lg object-cover
            object-right"
        />
      </Container>
    </section>
  );
}
