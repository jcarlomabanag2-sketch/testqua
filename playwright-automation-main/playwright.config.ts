import { defineConfig, devices } from '@playwright/test';
import { config } from 'dotenv';
import { AUTH_FILE } from './tests/constants';

// Loads TEST_USER_USERNAME, TEST_USER_PASSWORD, BASE_URL from .env.test into process.env.
config({ path: '.env.test', quiet: true });

export default defineConfig({
  testDir: './tests',
  fullyParallel: true, // every test is independent, so they can run side by side
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 3,
  timeout: 45_000,
  expect: { timeout: 15_000 }, // web-first assertions retry for up to 15 s
  // The HTML report is written to playwright-report/ (open it with `npm run report`).
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL || 'https://ecorouteai.com',
    actionTimeout: 15_000,
    // Evidence is kept when a test fails.
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    launchOptions: { slowMo: Number(process.env.SLOW_MO) || 0 },
  },

  projects: [
    // 1. Logs in once and saves the session (tests/auth.setup.ts).
    { name: 'setup', testMatch: /auth\.setup\.ts/ },

    // 2. Logged-out tests (login, signup, route guard, legal pages, mobile public pages).
    { name: 'public', testDir: './tests/public', use: { ...devices['Desktop Chrome'] } },

    // 3. Logged-in tests. Runs after `setup` and starts with its saved session.
    {
      name: 'app',
      testDir: './tests/app',
      use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
      dependencies: ['setup'],
    },
  ],
});
