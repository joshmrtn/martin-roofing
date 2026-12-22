import { Card } from '@/app/ui/card';
import { Section } from '@/app/ui/section';

const services = [
  {
    title: 'Roof Replacement',
    text: 'Full replacement of your roof. We tear off the old, worn-out roof and install a brand-new roofing system.',
  },
  {
    title: 'Roof Repair',
    text: 'Got leaks? We can fix missing or damaged shingles, damaged flashing, and other issues.',
  },
  { title: 'New Construction', text: 'A brand-new roof on a brand-new house.' },
  {
    title: 'Roof Inspection',
    text: 'We can assess your roof to check for damage and wear.',
  },
];

/** What the business offers, one card per service. */
export function Services() {
  return (
    <Section id="services" title="What We Offer" tone="surface">
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <li key={service.title}>
            <Card className="flex h-full flex-col gap-2">
              <h3 className="text-lg font-semibold">{service.title}</h3>
              <p className="text-fg-muted">{service.text}</p>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
