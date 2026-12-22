import { site } from '@/app/site';
import { ButtonAnchor, ButtonLink } from '@/app/ui/button';
import { Container } from '@/app/ui/container';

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
            <ButtonLink href="/estimate" size="lg">
              Free Estimate
            </ButtonLink>
            <ButtonAnchor href={site.phone.href} variant="secondary" size="lg">
              {site.phone.display}
            </ButtonAnchor>
          </div>
        </div>
        {/* Placeholder until the hero photo is chosen. */}
        <div
          className="flex aspect-4/3 items-center justify-center rounded-lg
            border-2 border-dashed border-border text-fg-muted"
        >
          TODO: hero photo
        </div>
      </Container>
    </section>
  );
}
