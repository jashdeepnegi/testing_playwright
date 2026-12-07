import { test, expect } from '@playwright/test';

// reset storagestate to empty for this file
test.use({ storageState: {cookies: [], origins: []}});

test.fail('bug test 1..', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" ascre substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('test 2..', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" ascre substring.
  await expect(page).toHaveTitle(/Playwright1/);
});