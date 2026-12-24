import { Card } from '@/app/ui/card';
import { Section } from '@/app/ui/section';
import { StarRating } from '@/app/ui/star-rating';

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

/** Customer quotes, under the average rating as stars and text. */
export function Reviews() {
  return (
    <Section id="reviews" title="Our Customers Love Us">
      <p className="flex flex-wrap items-center gap-3 text-fg-muted">
        <StarRating rating={4.9} />
        4.9 average from 142 reviews
      </p>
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
