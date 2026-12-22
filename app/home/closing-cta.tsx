import { site } from '@/app/site';
import { ButtonAnchor, ButtonLink } from '@/app/ui/button';
import { Section } from '@/app/ui/section';

/** The last ask before the footer: the same two actions as the hero. */
export function ClosingCta() {
  return (
    <Section id="get-started" title="Buy Peace of Mind" tone="surface">
      <p className="text-lg text-fg-muted">
        Get an estimate, or call us for a quote.
      </p>
      <div className="flex flex-wrap gap-4">
        <ButtonLink href="/estimate" size="lg">
          Free Estimate
        </ButtonLink>
        <ButtonAnchor href={site.phone.href} variant="secondary" size="lg">
          {site.phone.display}
        </ButtonAnchor>
      </div>
    </Section>
  );
}
