import Link from 'next/link';
import { site } from '@/app/site';
import { ButtonLink } from '@/app/ui/button';
import { Container } from '@/app/ui/container';
import { TextAnchor } from '@/app/ui/text-link';

/**
 * The bar at the top of every page. On phones, the call and estimate actions
 * move to `MobileActionBar` instead.
 */
export function SiteHeader() {
  return (
    <header className="border-b border-border-muted">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="rounded-sm text-lg font-bold tracking-tight outline-focus
            focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          {site.name}
        </Link>
        <div className="hidden items-center gap-6 sm:flex">
          <TextAnchor href={site.phone.href}>{site.phone.display}</TextAnchor>
          <ButtonLink href="/estimate">Free Estimate</ButtonLink>
        </div>
      </Container>
    </header>
  );
}
