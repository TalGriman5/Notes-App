import { expect, test } from '@playwright/test';

const CLIENT_URL = 'http://localhost:3000'; 

test.describe('Frontend Note App Playwright Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(CLIENT_URL);
  });

  test('should create a new note', async ({ page }) => {
    test.setTimeout(30000);
    await page.waitForTimeout(12000);
    
    await page.locator('button[name="add_new_note"]').click();
    await page.locator('input[name="text_input_new_note"]').fill('Playwright content');
    await page.locator('button[name="text_input_save_new_note"]').click();
    await expect(page.locator('.notification')).toHaveText('Added a new note');
  });

  test('should read/display notes with data-testid', async ({ page }) => {
    const note = page.locator('.note[data-testid]').first();
    await expect(note).toBeVisible();
  });

  test('should update a note', async ({ page }) => {
    const firstNote = page.locator('.note[data-testid]').first();
    const noteId = await firstNote.getAttribute('data-testid');
    
    await page.locator(`[data-testid="edit-${noteId}"]`).click();
    await page.locator(`[data-testid="text_input-${noteId}"]`).fill('Updated playwright content');
    await page.locator(`[data-testid="text_input_save-${noteId}"]`).click();
    await expect(page.locator('.notification')).toHaveText('Note updated');
  });

  test('should delete a note', async ({ page }) => {
    const firstNote = page.locator('.note[data-testid]').first();
    const noteId = await firstNote.getAttribute('data-testid');
    
    await page.locator(`[data-testid="delete-${noteId}"]`).click();
    await expect(page.locator('.notification')).toHaveText('Note deleted');
  });
});