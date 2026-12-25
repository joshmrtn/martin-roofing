import type { Metadata } from 'next';
import { site } from '@/app/site';
import { DemoNotice } from '@/app/ui/demo-notice';
import { MobileActionBar } from '@/app/ui/mobile-action-bar';
import { SiteFooter } from '@/app/ui/site-footer';
import { SiteHeader } from '@/app/ui/site-header';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Martin Roofing',
    template: `%s | ${site.name}`,
  },
  description:
    'A demo site for a fictional roofing company, Martin Roofing. Built by Josh Martin.',
  // A fictional business shouldn't turn up in search results. Only the meta
  // tag: a robots.txt that blocks crawlers would hide this tag from them.
  robots: { index: false },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // The attribute tells Next to turn smooth scrolling off while it moves
    // between pages, so only jumps within a page glide.
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className="h-full antialiased"
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only rounded-md bg-background px-4 py-2 font-semibold
            outline-focus focus:not-sr-only focus:fixed focus:top-2 focus:left-2
            focus:z-20 focus:outline-2"
        >
          Skip to content
        </a>
        {/* Fixed-position chrome stays outside the animated wrapper: a
            `translate` on an ancestor would pin it to the wrapper instead
            of the screen. */}
        <div
          className="flex flex-1 flex-col pb-(--action-bar-h)
            motion-safe:animate-reveal-notice sm:pb-0"
        >
          <DemoNotice />
          <SiteHeader />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <SiteFooter />
        </div>
        <MobileActionBar />
      </body>
    </html>
  );
}
