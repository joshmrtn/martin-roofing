import { expect, test } from '@playwright/test';
import { estimatePath } from '@/app/estimate/links';
import {
  expectAccessible,
  openCalculator,
  priceOn,
} from '@/checks/browser/page';

test.describe('estimate page', () => {
  test('updates the price and the URL as answers change', async ({ page }) => {
    await openCalculator(page, estimatePath);
    const price = priceOn(page);
    const before = await price.innerText();

    await page.getByRole('radio', { name: 'Slate' }).check();

    await expect(price).not.toHaveText(before);
    await expect(page).toHaveURL(`${estimatePath}?material=slate`);
  });

  test('restores the answers in a shared link', async ({ page }) => {
    await openCalculator(page, `${estimatePath}?livingArea=2400&chimneys=2`);

    await expect(page.getByLabel('Living area')).toHaveValue('2400');
    // Visible only if the drawer it sits in opened.
    await expect(page.getByLabel('Chimneys')).toBeVisible();
    await expect(page.getByLabel('Chimneys')).toHaveValue('2');
  });

  test('swaps the size field and keeps what was typed', async ({ page }) => {
    await openCalculator(page, estimatePath);
    const known = page.getByRole('switch', { name: 'I know my roof size' });
    await page.getByLabel('Living area').fill('2400');

    // The checkbox is visually hidden, so visitors click its label.
    await page.getByText('I know my roof size').click();
    await expect(known).toBeChecked();
    await expect(page.getByLabel('Roof area')).toBeVisible();
    await expect(page.getByLabel('Living area')).toHaveCount(0);

    await page.getByText('I know my roof size').click();
    await expect(page.getByLabel('Living area')).toHaveValue('2400');
  });

  test('keeps the answers when Enter is pressed', async ({ page }) => {
    await openCalculator(page, estimatePath);
    const field = page.getByLabel('Living area');
    await field.fill('5');
    await field.press('Enter');
    // A reload would bring back the default.
    await expect(field).toHaveValue('5');
    await expect(page).toHaveURL(estimatePath);
  });

  test('says when the price is out of date', async ({ page }) => {
    await openCalculator(page, estimatePath);
    const price = priceOn(page);
    const field = page.getByLabel('Living area');
    const notice = page.getByText('Not updated. Check your answers.');
    const call = page.getByRole('link', {
      name: 'Call for a Free Consultation',
    });
    const priceBefore = await price.innerText();
    // Measured from the price, since the page may scroll in between.
    const callOffset = async () => {
      const [callBox, priceBox] = [
        await call.boundingBox(),
        await price.boundingBox(),
      ];
      if (!callBox || !priceBox) throw new Error('Call button or price hidden');
      return callBox.y - priceBox.y;
    };
    const offsetBefore = await callOffset();

    await field.fill('5');
    // Not while typing: only after leaving the field.
    await expect(notice).toHaveCount(0);
    await field.press('Tab');

    await expect(notice).toBeVisible();
    await expect(field).toHaveAccessibleDescription(
      'Enter a number from 400 to 10,000'
    );
    await expect(price).toHaveText(priceBefore);
    expect(await callOffset()).toBeCloseTo(offsetBefore, 0);
    await expectAccessible(page);

    await field.fill('2400');
    await expect(notice).toHaveCount(0);
    await expect(price).not.toHaveText(priceBefore);
  });
});

test.describe('calculator on the home page', () => {
  test.use({ permissions: ['clipboard-read', 'clipboard-write'] });

  test('shares a link to the estimate page', async ({ page }) => {
    // Without a share sheet, the button copies the link instead.
    await page.addInitScript(() => {
      Reflect.deleteProperty(Navigator.prototype, 'canShare');
    });
    await openCalculator(page, '/');
    await page.getByRole('radio', { name: 'Slate' }).check();
    await page.getByRole('button', { name: 'Share Your Estimate' }).click();

    await expect(page.getByText('Link copied')).toBeVisible();
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    const link = new URL(copied);
    expect(link.pathname + link.search).toBe(`${estimatePath}?material=slate`);
    // The home page's own URL stays clean.
    await expect(page).toHaveURL('/');
  });
});
