import { test, expect, credentials } from '../fixtures';

// These tests log in through the form themselves (no saved session), so logging out
// here can never break the saved session used by tests/app/.
test.describe('Authentication & Session: login and logout', () => {
  test.skip(!credentials.present, 'needs TEST_USER_USERNAME / TEST_USER_PASSWORD in .env.test');

  test('TC-07: valid credentials open the dashboard', { tag: '@High' }, async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(credentials.username, credentials.password);
    await expect(page).toHaveURL(/\/dashboard$/, { timeout: 30_000 });
    await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible();
  });

  test('TC-08: logout returns to /login and blocks protected pages', { tag: '@High' }, async ({ page, loginPage, sidebar }) => {
    await loginPage.goto();
    await loginPage.login(credentials.username, credentials.password);
    await expect(page).toHaveURL(/\/dashboard$/, { timeout: 30_000 });

    await sidebar.logoutButton.click();
    await expect(page).toHaveURL(/\/login$/);

    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\/login$/);
  });
});
