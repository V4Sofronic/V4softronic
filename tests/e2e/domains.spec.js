import { expect, test } from '@playwright/test';

test('domain results can be selected and calculate a first-year total from returned prices', async ({ page }) => {
  const searchRequests = [];
  await page.route('**/api/domains/check', async (route) => {
    searchRequests.push(route.request().postDataJSON());
    await route.fulfill({
      json: {
        ok: true,
        liveChecked: true,
        checkedAt: '2026-12-12T09:00:00.000Z',
        message: 'Registry response received.',
        domains: [
          { name: 'v4soft.com', status: 'available', registrationCost: 8.57, renewalCost: 9.99, currency: 'USD', pkrRegistration: 2400 },
          { name: 'v4soft.net', status: 'taken', registrationCost: null, renewalCost: null, currency: null },
          { name: 'v4soft.co', status: 'ask', registrationCost: null, renewalCost: null, currency: null, reason: 'unsupported_extension' },
          { name: 'v4soft.io', status: 'available', registrationCost: 38, renewalCost: 38, currency: 'USD', pkrRegistration: 10600 }
        ]
      }
    });
  });
  await page.route('**/api/domains/lookup/**', (route) => route.fulfill({
    json: { ok: true, domain: 'v4soft.net', registrationDate: '2022-05-01', expiryDate: '2027-05-01' }
  }));

  await page.goto('/domains');
  await expect(page.getByRole('heading', { name: 'Find the right domain for your business.' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'See public record' })).toBeDisabled();
  await page.getByRole('textbox', { name: 'Business name' }).fill('v4soft');
  await page.getByRole('button', { name: 'Check availability' }).click();

  const comCheckbox = page.getByRole('checkbox', { name: 'Select v4soft.com' });
  await expect(comCheckbox).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Select v4soft.net' })).toBeDisabled();
  await expect(page.getByRole('checkbox', { name: 'Select v4soft.co', exact: true })).toBeDisabled();
  await expect(page.locator('.selection-total')).toContainText('$46.57');
  await expect(page.getByText('≈ PKR 2,400')).toBeVisible();
  await expect(page.getByRole('button', { name: 'See public record' })).toBeEnabled();

  await comCheckbox.uncheck();
  await expect(page.locator('.selection-total')).toContainText('$38.00');
  await page.getByRole('button', { name: 'See public record' }).click();
  await expect(page.locator('.lookup-result')).toContainText('Registered: 2022-05-01');

  await page.getByRole('button', { name: 'v4soft.studio' }).click();
  await expect(page.getByRole('textbox', { name: 'Business name' })).toHaveValue('v4soft');
  await page.getByRole('button', { name: 'Check availability' }).click();
  await expect.poll(() => searchRequests.length).toBe(2);
  expect(searchRequests[1]).toEqual({ name: 'v4soft', extensions: ['.studio'] });
});

test('domain page clearly reports when live prices and availability are not configured', async ({ page }) => {
  await page.route('**/api/domains/check', (route) => route.fulfill({
    json: {
      ok: true,
      liveChecked: false,
      checkedAt: null,
      message: 'Live registrar is not configured',
      domains: [{ name: 'v4soft.com', status: 'ask', registrationCost: null, renewalCost: null, currency: null, reason: 'provider_unavailable' }]
    }
  }));

  await page.goto('/domains');
  await page.getByRole('textbox', { name: 'Business name' }).fill('v4soft');
  await page.getByRole('button', { name: 'Check availability' }).click();
  await expect(page.getByRole('status')).toContainText('not configured');
  await expect(page.locator('.domain-results .sample-label')).toHaveText('Not verified');
  await expect(page.getByRole('checkbox', { name: 'Select v4soft.com' })).toBeDisabled();
  await expect(page.locator('.selection-total')).toContainText('Select available domains');

  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
});
