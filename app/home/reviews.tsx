import { Card } from '@/app/ui/card';
import { Section } from '@/app/ui/section';

const reviews = [
  { quote: 'TODO: review 1', author: 'TODO: reviewer 1' },
  { quote: 'TODO: review 2', author: 'TODO: reviewer 2' },
  { quote: 'TODO: review 3', author: 'TODO: reviewer 3' },
];

/**
 * Customer quotes. The rating is text for now; stars come later and need 3:1
 * contrast (amber `--accent` on the page is only 1.61:1).
 */
export function Reviews() {
  return (
    <Section id="reviews" title="TODO: reviews heading" tone="surface">
      <p className="text-fg-muted">TODO: overall rating, as text</p>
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
