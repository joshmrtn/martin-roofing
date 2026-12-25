import AxeBuilder from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';

/**
 * Opens a page with the calculator and waits until React runs the form.
 * Before that the fields are plain HTML, and anything typed is lost. React
 * marks the elements it controls with `__react…` keys.
 */
export async function openCalculator(page: Page, path: string) {
  await page.goto(path);
  await page.waitForFunction(() => {
    const field = document.querySelector('#calculator form input');
    return (
      field !== null &&
      Object.keys(field).some((key) => key.startsWith('__react'))
    );
  });
}

/** The estimated price, such as "$9,000–$14,500". */
export const priceOn = (page: Page) => page.locator('#calculator output');

/** Fails with the rule and elements for each accessibility problem found. */
export async function expectAccessible(page: Page) {
  // Colors measured partway through a transition would be wrong.
  await page.evaluate(() =>
    Promise.all(document.getAnimations().map((animation) => animation.finished))
  );
  const { violations } = await new AxeBuilder({ page }).analyze();
  const problems = violations.map(
    ({ id, nodes }) =>
      `${id}: ${nodes.map((node) => node.target.join(' ')).join(', ')}`
  );
  expect(problems).toEqual([]);
}
