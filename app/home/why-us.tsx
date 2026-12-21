import { Section } from '@/app/ui/section';

const reasons = [
  { title: 'TODO: reason 1', text: 'TODO: reason 1 detail' },
  { title: 'TODO: reason 2', text: 'TODO: reason 2 detail' },
  { title: 'TODO: reason 3', text: 'TODO: reason 3 detail' },
];

/** Why a homeowner should trust this roofer. */
export function WhyUs() {
  return (
    <Section id="why-us" title="TODO: why-us heading">
      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((reason) => (
          <li key={reason.title} className="flex flex-col gap-2">
            <h3 className="text-lg font-semibold">{reason.title}</h3>
            <p className="text-fg-muted">{reason.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
