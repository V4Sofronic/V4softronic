import { expect, test } from '@playwright/test';

test('contact project form shows only the active step and stays responsive', async ({ page }) => {
  const steps = page.locator('.project-form-card .form-step');

  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/contact');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    await expect(steps.nth(0)).toBeVisible();
    for (let index = 1; index < 4; index += 1) {
      await page.getByRole('button', { name: /Continue/ }).click();
      await expect(steps.nth(index)).toBeVisible();
      await expect(steps.nth(index - 1)).toBeHidden();
    }
    await expect(page.getByRole('checkbox')).toHaveCSS('width', '18px');
  }
});
