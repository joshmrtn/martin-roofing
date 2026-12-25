import { expect, test, type Page } from '@playwright/test';
import { estimatePath } from '@/app/estimate/links';
import { expectAccessible } from '@/checks/browser/page';

const pages = [
  { name: 'home', path: '/' },
  { name: 'estimate', path: estimatePath },
  { name: '404', path: '/no-such-page' },
];

/** Phone sizes, where the action bar is fixed to the bottom of the screen. */
const phones = [
  { width: 320, height: 640 },
  { width: 375, height: 667 },
  { width: 412, height: 915 },
];

/** More Tab presses than any page needs, so a focus trap can't hang a test. */
const maxTabs = 150;

/**
 * Describes the focused control, and whether it's off the top of the screen
 * or under the action bar. For the bar, a radio or switch counts as its whole
 * label, which shows the focus ring. At the top only the control itself
 * counts: a tall tile's picture may be cut off there.
 */
function focused(page: Page) {
  return page.evaluate(() => {
    const element = document.activeElement;
    const bar = document.querySelector('nav[aria-label="Contact"]');
    if (!element || !bar) throw new Error('No focused element or action bar');
    const box = (element.closest('label') ?? element).getBoundingClientRect();
    const inBar = bar.contains(element);
    const bottom = inBar ? innerHeight : bar.getBoundingClientRect().top;
    const text = (
      element.closest('label')?.textContent ||
      element.textContent ||
      element.getAttribute('name') ||
      element.tagName
    ).trim();
    return {
      text,
      inBar,
      // Half a pixel of slack for fractional positions.
      hidden:
        element.getBoundingClientRect().top < -0.5 || box.bottom > bottom + 0.5,
    };
  });
}

for (const { name, path } of pages) {
  test(`${name} page has no axe violations`, async ({ page }) => {
    await page.goto(path);
    await expectAccessible(page);
  });

  for (const viewport of phones) {
    const size = `${viewport.width}x${viewport.height}`;
    test(`${name} page keeps focus in view at ${size}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto(path);

      // The skip link is first on every page, and the bar's estimate button
      // is last. Tab from one to the other, then all the way back.
      const isFirst = (text: string) => text === 'Skip to content';
      const isLast = (text: string, inBar: boolean) =>
        inBar && text === 'Free Estimate';

      const hidden: string[] = [];
      for (const key of ['Tab', 'Shift+Tab']) {
        let done = false;
        for (let presses = 0; presses < maxTabs && !done; presses++) {
          await page.keyboard.press(key);
          const now = await focused(page);
          if (now.hidden) hidden.push(`${key}: ${now.text}`);
          done =
            key === 'Tab' ? isLast(now.text, now.inBar) : isFirst(now.text);
        }
        expect(done, `${key} reached the other end of the page`).toBe(true);
      }
      expect(hidden).toEqual([]);
    });
  }
}
