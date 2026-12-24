import clsx from 'clsx';
import { useId } from 'react';

import { starFills } from '@/app/ui/star-fills';

const starPoints =
  '10,1 12.35,7.26 19.04,7.56 13.8,11.74 15.58,18.19 10,14.5 4.42,18.19 6.2,11.74 0.96,7.56 7.65,7.26';

type StarRatingProps = {
  /** The average rating, such as 4.9. */
  rating: number;
  /** How many stars make a perfect score. */
  outOf?: number;
  className?: string;
};

/**
 * A row of amber stars filled to `rating`. The dark edge gives them 3:1
 * contrast on the page, which amber alone doesn't reach. Decoration only:
 * hidden from screen readers, so always show the rating as text beside it.
 */
export function StarRating({ rating, outOf = 5, className }: StarRatingProps) {
  const id = useId();

  return (
    <span aria-hidden className={clsx('inline-flex gap-0.5', className)}>
      {starFills(rating, outOf).map((fill, index) => {
        const gradientId = `${id}-${index}`;
        return (
          <svg key={index} viewBox="0 0 20 20" className="size-5">
            <defs>
              <linearGradient id={gradientId}>
                <stop offset={fill} stopColor="var(--accent)" />
                <stop offset={fill} stopColor="transparent" />
              </linearGradient>
            </defs>
            <polygon
              points={starPoints}
              fill={`url(#${gradientId})`}
              stroke="var(--accent-fg)"
              strokeWidth={1.5}
              strokeLinejoin="round"
            />
          </svg>
        );
      })}
    </span>
  );
}
