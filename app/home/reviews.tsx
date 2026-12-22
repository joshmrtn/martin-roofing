import { Card } from '@/app/ui/card';
import { Section } from '@/app/ui/section';

const reviews = [
  {
    quote: "I've never been happier than when I worked with Martin Roofing!",
    author: 'Greg M.',
  },
  {
    quote:
      'My roof was leaking, and nobody could figure it out. Martin Roofing fixed it fast.',
    author: 'Janice P.',
  },
  {
    quote:
      "When I bought my house, Martin Roofing inspected it for me and found problems I didn't even think to ask about.",
    author: 'Anthony A.',
  },
];

/**
 * Customer quotes. The rating is text for now; stars come later and need 3:1
 * contrast (amber `--accent` on the page is only 1.61:1).
 */
export function Reviews() {
  return (
    <Section id="reviews" title="Our Customers Love Us" tone="surface">
      <p className="text-fg-muted">4.9 average from 142 reviews</p>
      <ul className="grid gap-6 lg:grid-cols-3">
        {reviews.map((review) => (
          <li key={review.author}>
            <Card className="h-full">
              <figure className="flex h-full flex-col justify-between gap-4">
                <blockquote>
                  <p>{review.quote}</p>
                </blockquote>
                <figcaption className="text-sm font-semibold">
                  {review.author}
                </figcaption>
              </figure>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
