import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './playwright-tests',
  timeout: 40000,
  //globalSetup: './global-setup.ts',
  expect: {
    timeout: 10000,
  },
  use: {
    headless: true,
  },
});