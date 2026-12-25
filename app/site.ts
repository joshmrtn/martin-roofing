/** Facts about the business, shared by every page. */
export const site = {
  name: 'Martin Roofing',
  phone: {
    // 555-0100 to 555-0199 are reserved for fiction, so this rings no one.
    display: '(978) 555-0142',
    href: 'tel:+19785550142',
  },
  // Where the site is served. Link previews need full URLs.
  url: 'https://martin-roofing.joshmrtn.workers.dev',
  // Where the demo notice sends visitors who want a site like this one.
  authorUrl: 'https://joshmrtn.com',
  sourceUrl: 'https://github.com/joshmrtn/martin-roofing',
} as const;
