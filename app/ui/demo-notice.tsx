import { site } from '@/app/site';
import { Container } from '@/app/ui/container';
import { TextAnchor } from '@/app/ui/text-link';

/**
 * Tells visitors the business is fictional. At least `--notice-h` tall, so
 * the page can slide down to reveal it without a layout shift (see
 * `globals.css`). It grows rather than clipping when text needs more room
 * (large text, wider text spacing); the slide then starts partly revealed.
 */
export function DemoNotice() {
  return (
    <aside
      aria-label="Demo notice"
      className="flex min-h-(--notice-h) bg-surface text-xs text-fg-muted
        sm:text-sm"
    >
      <Container className="flex items-center justify-center py-1 text-center">
        <p>
          This site is a demo, not a real business. Built by{' '}
          <TextAnchor href={site.authorUrl}>Josh Martin</TextAnchor>
        </p>
      </Container>
    </aside>
  );
}
