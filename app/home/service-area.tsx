import { Section } from '@/app/ui/section';

/** Where the business works. No real street address. */
export function ServiceArea() {
  return (
    <Section id="service-area" title="Where We Work" tone="surface">
      <p className="text-lg text-fg-muted">
        Serving the North Shore of Massachusetts
      </p>
      <p>
        Salem, Beverly, Danvers, Peabody, Marblehead, Lynn, Swampscott, Wenham,
        Essex, Ipswich, Manchester-by-the-Sea, Gloucester, Rockport, and Nahant.
      </p>
    </Section>
  );
}
