import { test as setup, expect, credentials } from './fixtures';
import { AUTH_FILE } from './constants';

// Logs in ONCE and saves the session. The `app` project loads that file,
// so every test in tests/app/ starts already logged in.
setup('authenticate demo account', async ({ page, loginPage }) => {
  setup.setTimeout(60_000);
  expect(
    credentials.present,
    'Add TEST_USER_USERNAME and TEST_USER_PASSWORD to .env.test (see .env.example)',
  ).toBeTruthy();

  await loginPage.goto();
  await loginPage.login(credentials.username, credentials.password);
  await expect(page).toHaveURL(/\/dashboard$/, { timeout: 30_000 });
  await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible();

  await page.context().storageState({ path: AUTH_FILE });
});
