import type { Metadata } from 'next';
import { estimatePath } from '@/app/estimate/links';
import { ButtonLink } from '@/app/ui/button';
import { Container } from '@/app/ui/container';

export const metadata: Metadata = {
  title: 'Page Not Found',
};

/**
 * Shown for any path the site doesn't have; the static export builds it to
 * `404.html`. Next sends this file along with every page, so it stays a
 * Server Component with plain links.
 */
export default function NotFound() {
  return (
    <Container className="flex flex-col items-start gap-6 py-16 sm:py-24">
      <p className="font-semibold text-brand">404</p>
      <h1 className="text-4xl font-bold tracking-tight">Page Not Found</h1>
      <p className="max-w-prose text-lg text-fg-muted">
        Head to the home page to learn more about what we can do for you.
      </p>
      <div className="flex flex-wrap gap-4">
        <ButtonLink href="/" size="lg">
          Go to Home Page
        </ButtonLink>
        <ButtonLink href={estimatePath} variant="secondary" size="lg">
          Free Estimate
        </ButtonLink>
      </div>
    </Container>
  );
}
