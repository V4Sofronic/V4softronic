import { expect, test } from '@playwright/test';

test('category filters persist in the URL and show an accessible empty state', async ({ page }) => {
  await page.goto('/work');
  await page.locator('.work-controls').getByRole('button', { name: 'E-commerce', exact: true }).click();
  await expect(page).toHaveURL(/category=e-commerce/);
  await expect(page.locator('.work-card')).toHaveCount(1);
  await expect(page.locator('.work-controls').getByRole('button', { name: 'E-commerce', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(page.locator('.work-controls').getByRole('button', { name: 'E-commerce', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.locator('.work-controls').getByRole('button', { name: 'UI/UX', exact: true }).click();
  await expect(page.getByText('No projects in this category yet.')).toBeVisible();
  await expect(page.getByText('0 projects found')).toBeAttached();
});

test('sort changes card ordering and Featured remains a data-driven bento card', async ({ page }) => {
  await page.goto('/work');
  const cards = page.locator('.work-card');
  await expect(cards.first()).toHaveClass(/work-card-featured/);
  await expect(cards.nth(1).locator('h2')).toHaveText('Test Fresh E-commerce');
  await page.locator('.sort-control select').selectOption('impact');
  await expect(page).toHaveURL(/sort=impact/);
  await expect(cards.nth(1).locator('h2')).toHaveText('Test Impact Local Business');
  await expect(cards.first().locator('.result-tag')).toHaveText('+20% test enquiries');
});

test('work page adds the project preview while keeping all published cards', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/work');
  await expect(page.getByRole('heading', { name: 'Work we are proud to put our name on.' })).toBeVisible();
  const controlsTop = (await page.locator('.work-controls').boundingBox()).y;
  const gridTop = (await page.locator('.work-grid-section').boundingBox()).y;
  const showcaseTop = (await page.getByRole('region', { name: 'Project showcase' }).boundingBox()).y;
  expect(controlsTop).toBeLessThan(gridTop);
  expect(gridTop).toBeLessThan(showcaseTop);
  await expect(page.getByRole('region', { name: 'Project showcase' })).toBeVisible();
  await expect(page.locator('.project-showcase .showcase-card')).toHaveCount(3);
  await expect(page.getByRole('heading', { name: 'Inside a case study' })).toBeVisible();
  await expect(page.locator('.work-grid .work-card')).toHaveCount(4);
  await expect(page.locator('.work-grid-four .work-card').last()).toHaveCSS('grid-column-start', 'span 2');

  const activeTitle = page.locator('.case-preview-project-title');
  const original = await activeTitle.textContent();
  await page.getByRole('button', { name: /Show next project/ }).click();
  await expect(activeTitle).not.toHaveText(original);

  const solution = page.getByRole('button', { name: 'Solution', exact: true });
  await solution.click();
  await expect(solution).toHaveAttribute('aria-pressed', 'true');
});

test('desktop hover loads preview only on intent', async ({ page }) => {
  await page.goto('/work');
  const card = page.locator('.work-grid .work-card').first();
  await expect(card.locator('.project-preview-layer')).toHaveCount(0);
  await card.hover();
  await expect(card.locator('.project-preview-layer img')).toBeVisible();
});

test('showcase supports keyboard navigation and reduced-motion fallback', async ({ page }) => {
  await page.goto('/work');
  const showcase = page.getByRole('region', { name: 'Project showcase' });
  await showcase.scrollIntoViewIfNeeded();
  await expect(showcase).toHaveClass(/is-3d/);
  const activeTitle = showcase.locator('.showcase-card-1 h3');
  const original = await activeTitle.textContent();
  await showcase.focus();
  await page.keyboard.press('ArrowRight');
  await expect(activeTitle).not.toHaveText(original);
  const cardBox = await showcase.locator('.showcase-card-1').boundingBox();
  await page.mouse.move(cardBox.x + cardBox.width / 2, cardBox.y + cardBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(cardBox.x + cardBox.width / 2 - 100, cardBox.y + cardBox.height / 2);
  await page.mouse.up();
  await expect(activeTitle).not.toHaveText(original);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(showcase).toHaveClass(/is-static/);
});

test('case study renders verified content, metadata, next project and keyboard-operated comparison', async ({ page }) => {
  await page.goto('/work/featured-web-app');
  await expect(page.getByRole('heading', { name: 'Test Featured Web App — in context.' })).toBeVisible();
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/projects\/allure-beauty-studio\/cover.webp$/);
  expect(await page.locator('#project-jsonld').textContent()).toContain('"@type":"CreativeWork"');
  await expect(page.getByRole('heading', { name: 'Verified results' })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Client testimonial' })).toBeVisible();
  const slider = page.getByRole('slider', { name: 'Compare before and after for Test Featured Web App' });
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  await expect(slider).toHaveAttribute('aria-valuenow', '51');
  await expect(page.getByRole('link', { name: 'Test Fresh E-commerce' })).toHaveAttribute('href', '/work/fresh-ecommerce');
});

test('unverified results and quotes without permission stay hidden', async ({ page }) => {
  await page.goto('/work/quiet-concept');
  await expect(page.getByRole('heading', { name: 'Verified results' })).toHaveCount(0);
  await expect(page.locator('.result-tag')).toHaveCount(0);
  await expect(page.getByRole('region', { name: 'Client testimonial' })).toHaveCount(0);
});

test('production output does not expose drafts or include them in the sitemap', async ({ page, request }) => {
  const sitemap = await request.get('/sitemap.xml');
  expect(await sitemap.text()).not.toContain('draft-hidden');
  await page.goto('/work/draft-hidden');
  await expect(page.getByRole('heading', { name: 'That project is not in the archive.' })).toBeVisible();
});

test('work and case-study layouts do not overflow at 360, 768 or 1440 pixels', async ({ page }, testInfo) => {
  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/work');
    await expect(page.locator('.work-grid')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`work-${width}.png`), fullPage: true });
    await page.goto('/work/featured-web-app');
    await expect(page.getByRole('heading', { name: 'Test Featured Web App — in context.' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`case-${width}.png`), fullPage: true });
  }
});
