import { Card } from '@/app/ui/card';
import { Section } from '@/app/ui/section';

const services = [
  { title: 'TODO: service 1', text: 'TODO: service 1 description' },
  { title: 'TODO: service 2', text: 'TODO: service 2 description' },
  { title: 'TODO: service 3', text: 'TODO: service 3 description' },
  { title: 'TODO: service 4', text: 'TODO: service 4 description' },
];

/** What the business offers, one card per service. */
export function Services() {
  return (
    <Section id="services" title="TODO: services heading" tone="surface">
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
