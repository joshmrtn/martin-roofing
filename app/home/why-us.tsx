import { Section } from '@/app/ui/section';

const reasons = [
  {
    title: 'Quality Guaranteed',
    text: 'Our 10-year warranty covers any defect in our workmanship.',
  },
  {
    title: 'We Care',
    text: "We don't leave nails or debris in your yard for your kids to step on, and we'll protect your gardens and siding.",
  },
  {
    title: 'Licensed and Insured',
    text: "We hold a Construction Supervisor License and Home Improvement Contractor registration, so you know you're hiring a pro.",
  },
  {
    title: 'Local to the North Shore',
    text: "We know what a nor'easter, ice dams, and salty air can do to a roof.",
  },
];

/** Why a homeowner should trust this roofer. */
export function WhyUs() {
  return (
    <Section id="why-us" title="Why Pick Us?" tone="surface">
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
