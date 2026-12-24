import { defineConfig, devices } from '@playwright/test';

/** Set BASE_URL to test something already running, such as the Docker image. */
const external = process.env.BASE_URL;
const baseURL = external ?? 'http://localhost:3103';

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  workers: process.env.CI ? 2 : 4,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL, trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: external
    ? undefined
    : { command: 'node scripts/serve.mjs', url: baseURL, reuseExistingServer: !process.env.CI },
});
