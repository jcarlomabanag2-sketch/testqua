import { test, expect } from '../fixtures';

test.describe('Error & Network States: public pages', () => {
  test('TC-53: login stays usable when the server answers 500', { tag: '@High' }, async ({ page, loginPage, failBackend }) => {
    await loginPage.goto();
    await expect(loginPage.heading).toBeVisible();
    await failBackend(500);

    await loginPage.login('qa-probe-user', 'Probe-Password-123!');

    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.loginButton).toBeEnabled({ timeout: 30_000 });
  });
});
