import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './playwright-tests',
  timeout: 15000,
  expect: {
    timeout: 10000,
  },
  retries: 2,
  use: {
    headless: true,
  },
});