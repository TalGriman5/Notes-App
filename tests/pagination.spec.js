import { test, expect } from '@playwright/test';

test('Clicking "Next" moves to page 2 and disables its button', async ({ page }) => {
  // 1. Navigate to the app
  await page.goto('http://localhost:3000');

  // 2. Wait for the notes to load from the server
  await page.waitForSelector('.note');

  // 3. Find the "Next" button and click it
  const nextButton = page.locator('button[name="next"]');
  await nextButton.click();

  // 4. Verify that "page-2" button is now disabled (active page)
  const page2Button = page.locator('button[name="page-2"]');
  await expect(page2Button).toBeDisabled();
});