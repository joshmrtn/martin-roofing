import { site } from '@/app/site';
import { Container } from '@/app/ui/container';
import { TextAnchor } from '@/app/ui/text-link';

/** The end of every page: contact details, and the demo notice again. */
export function SiteFooter() {
  return (
    <footer className="border-t border-border-muted bg-surface text-sm">
      <Container
        className="flex flex-col gap-6 py-10 sm:flex-row sm:justify-between"
      >
        <div className="flex flex-col gap-1">
          <p className="font-bold">{site.name}</p>
          <p className="text-fg-muted">
            Serving the North Shore of Massachusetts
          </p>
          <TextAnchor href={site.phone.href} className="self-start">
            {site.phone.display}
          </TextAnchor>
        </div>
        <div className="flex flex-col gap-1 text-fg-muted sm:items-end">
          <p>
            This site is a demo, not a real business. Built by{' '}
            <TextAnchor href={site.authorUrl}>Josh Martin</TextAnchor>
          </p>
          <TextAnchor href={site.sourceUrl} className="self-start sm:self-end">
            Source code on GitHub
          </TextAnchor>
          <p>© 2026 {site.name}</p>
        </div>
      </Container>
    </footer>
  );
}
