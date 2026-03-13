import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 0,
  workers: 1,        // Run tests one at a time
  reporter: [['html', { outputFolder: 'playwright-report', open: 'never' }]],
});
