'use client';

import { usePathname } from 'next/navigation';
import {
  calculatorId,
  calculatorPages,
  estimatePath,
} from '@/app/estimate/links';
import { ButtonAnchor, ButtonLink } from '@/app/ui/button';

/**
 * The site-wide "Free Estimate" button. On a page with the calculator it
 * jumps there, so it never looks like it does nothing and never throws away
 * answers already typed in; elsewhere it opens the estimate page. The jump is
 * a plain `#` link: the browser makes it every time (Next ignores a click on
 * the hash already in the URL) and it keeps the answers in the URL.
 */
export function EstimateButton({ className }: { className?: string }) {
  const hasCalculator = calculatorPages.includes(usePathname());
  return hasCalculator ? (
    <ButtonAnchor href={`#${calculatorId}`} className={className}>
      Free Estimate
    </ButtonAnchor>
  ) : (
    <ButtonLink href={estimatePath} className={className}>
      Free Estimate
    </ButtonLink>
  );
}
