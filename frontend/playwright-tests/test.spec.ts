import { expect, test } from '@playwright/test';

const CLIENT_URL = 'http://localhost:3000'; 

test.describe('Frontend Note App Playwright Tests', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(CLIENT_URL);
  });

  async function registerAndLogin(page: any) {
    const uniqueUser = `pw_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    
    await page.goto(`${CLIENT_URL}/create-user`);
    await page.locator('[data-testid="create_user_form_name"]').fill('PW User');
    await page.locator('[data-testid="create_user_form_email"]').fill(`${uniqueUser}@test.com`);
    await page.locator('[data-testid="create_user_form_username"]').fill(uniqueUser);
    await page.locator('[data-testid="create_user_form_password"]').fill('123456');
    await page.locator('[data-testid="create_user_form_create_user"]').click();
    await expect(page.locator('[data-testid="go_to_login_button"]')).toBeVisible();

    await page.locator('[data-testid="go_to_login_button"]').click();
    await page.locator('[data-testid="login_form_username"]').fill(uniqueUser);
    await page.locator('[data-testid="login_form_password"]').fill('123456');
    await page.locator('[data-testid="login_form_login"]').click();
    await expect(page.locator('[data-testid="logout"]')).toBeVisible();
  }

  test('should create a new note', async ({ page }) => {
    test.setTimeout(30000);
    await registerAndLogin(page); 
    
    await page.locator('button[name="add_new_note"]').click();
    await page.locator('textarea[name="text_input_new_note"]').fill('Playwright content');
    await page.locator('button[name="text_input_save_new_note"]').click();
    await expect(page.locator('.notification')).toHaveText('Added a new note');
  });

 
  test('should read/display notes with data-testid', async ({ page }) => {
    const note = page.locator('.note[data-testid]').first();
    await expect(note).toBeVisible();
  });

  test('should update a note', async ({ page }) => {
    await registerAndLogin(page); 
    
    
    await page.locator('button[name="add_new_note"]').click();
    await page.locator('textarea[name="text_input_new_note"]').fill('Note to update');
    await page.locator('button[name="text_input_save_new_note"]').click();
    await expect(page.locator('.notification')).toHaveText('Added a new note');

    
    const firstNote = page.locator('.note[data-testid]').first();
    const noteId = await firstNote.getAttribute('data-testid');
    
    await page.locator(`[data-testid="edit-${noteId}"]`).click();
    await page.locator(`[data-testid="text_input-${noteId}"]`).fill('Updated playwright content');
    await page.locator(`[data-testid="text_input_save-${noteId}"]`).click();
    await expect(page.locator('.notification')).toHaveText('Note updated');
  });

  test('should delete a note', async ({ page }) => {
    await registerAndLogin(page); 
    
    await page.locator('button[name="add_new_note"]').click();
    await page.locator('textarea[name="text_input_new_note"]').fill('Note to delete');
    await page.locator('button[name="text_input_save_new_note"]').click();
    await expect(page.locator('.notification')).toHaveText('Added a new note');

    const firstNote = page.locator('.note[data-testid]').first();
    const noteId = await firstNote.getAttribute('data-testid');
    
    await page.locator(`[data-testid="delete-${noteId}"]`).click();
    await expect(page.locator('.notification')).toHaveText('Note deleted');
  });

  test('AI Assistant flow: login, open form, and generate text', async ({ page }) => {
    test.setTimeout(60000);
    await registerAndLogin(page); 

    await page.locator('button[name="add_new_note"]').click();
    
    const noteInput = page.locator('textarea[name="text_input_new_note"]');
    await noteInput.fill('');
    
    await page.locator('[data-testid="help_me_write"]').click();
    await page.locator('[data-testid="help_me_write_prompt"]').fill('Say hello in one short sentence.');
    await page.locator('[data-testid="help_me_write_submit"]').click();
    
    await expect(noteInput).not.toBeEmpty({ timeout: 30000 });
  });
});