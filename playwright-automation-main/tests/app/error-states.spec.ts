import { test, expect } from '../fixtures';

test.describe('Error & Network States: logged-in pages', () => {
  test('TC-51: Data Preferences survives a 500 error when refreshing', { tag: '@High' }, async ({ page, dataPreferences, failBackend }) => {
    await dataPreferences.goto();
    await expect(dataPreferences.heading).toBeVisible();

    await failBackend(500);
    await dataPreferences.refreshButton.click();

    await expect(page).toHaveURL(/\/settings\/data-preferences$/);
    await expect(dataPreferences.heading).toBeVisible();
    await expect(dataPreferences.refreshButton).toBeEnabled();
  });

  test('TC-52: Data Preferences survives losing the internet connection', { tag: '@Medium' }, async ({ page, dataPreferences }) => {
    await dataPreferences.goto();
    await expect(dataPreferences.heading).toBeVisible();

    await page.context().setOffline(true);
    try {
      await dataPreferences.refreshButton.click();
      await expect(page).toHaveURL(/\/settings\/data-preferences$/);
      await expect(dataPreferences.heading).toBeVisible();
    } finally {
      await page.context().setOffline(false);
    }
  });
});
