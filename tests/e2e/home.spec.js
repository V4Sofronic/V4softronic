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

test('home service ticker moves right smoothly, includes all services and respects motion controls', async ({ page }) => {
  await page.goto('/');
  const ticker = page.locator('.trust-track');
  await expect(page.getByRole('region', { name: 'Services and delivery principles' })).toBeVisible();
  const serviceItems = page.locator('.trust-group').first();
  for (const message of ['Selected for local growth', 'Built for conversion', 'Designed for trust', 'Launched with QA', 'UI/UX design', 'Custom web development', 'E-commerce', 'Brand systems', 'Conversion strategy', 'Launch & support', 'Shopify stores', 'WordPress websites']) {
    await expect(serviceItems).toContainText(message);
  }

  await expect(ticker).toHaveCSS('animation-timing-function', 'linear');
  await expect(ticker).toHaveCSS('animation-iteration-count', 'infinite');
  await page.locator('.trust-items').hover();
  await expect(ticker).toHaveCSS('animation-play-state', 'running');
  const position = () => ticker.evaluate((element) => {
    const transform = getComputedStyle(element).transform;
    return transform === 'none' ? 0 : new DOMMatrixReadOnly(transform).m41;
  });
  const start = await position();
  await page.waitForTimeout(350);
  expect(await position()).toBeGreaterThan(start);

  const pause = page.getByRole('button', { name: 'Pause services ticker' });
  await pause.click();
  await expect(page.getByRole('button', { name: 'Resume services ticker' })).toHaveAttribute('aria-pressed', 'true');
  expect(await ticker.evaluate((element) => getComputedStyle(element).animationPlayState)).toBe('paused');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(await ticker.evaluate((element) => getComputedStyle(element).animationName)).toBe('none');
});
