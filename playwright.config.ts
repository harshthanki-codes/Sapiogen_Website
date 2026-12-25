import { defineConfig } from '@playwright/test';

/** Runs against the production build: `npm run build` first, then `npm test`. */
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  // One browser at a time by default so low-memory machines cope; override with --workers.
  workers: process.env.CI ? 2 : 1,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:4321',
    // Set PW_EXECUTABLE to reuse an installed Chromium instead of `npx playwright install chromium`.
    launchOptions: { executablePath: process.env.PW_EXECUTABLE || undefined },
  },
  webServer: { command: 'npx astro preview --port 4321', url: 'http://localhost:4321', reuseExistingServer: !process.env.CI },
});
