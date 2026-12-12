import { expect, test } from '@playwright/test';

test('home services match the bento layout without horizontal overflow', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'What we build', level: 2 })).toBeVisible();
  await expect(page.locator('.home-services-section .service-feature h3')).toHaveText('Custom web development');
  await expect(page.locator('.home-services-section .service-card')).toHaveCount(4);

  await page.setViewportSize({ width: 1440, height: 900 });
  const desktop = await page.evaluate(() => {
    const feature = document.querySelector('.home-services-section .service-feature').getBoundingClientRect();
    const grid = document.querySelector('.home-services-section .service-grid');
    return {
      featureHeight: feature.height,
      gridHeight: grid.getBoundingClientRect().height,
      columns: getComputedStyle(grid).gridTemplateColumns.split(' ').length
    };
  });
  expect(desktop.columns).toBe(2);
  expect(Math.abs(desktop.featureHeight - desktop.gridHeight)).toBeLessThan(20);

  for (const width of [360, 768]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
});
