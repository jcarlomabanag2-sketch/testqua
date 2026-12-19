import { test, expect } from '../fixtures';
import { PROTECTED_ROUTES } from '../constants';

test.describe('Authentication & Session: route guard', () => {
  test('TC-09: every protected page redirects to /login when logged out', { tag: '@High' }, async ({ page }) => {
    for (const route of PROTECTED_ROUTES) {
      await page.goto(route);
      await expect(page, `${route} should redirect to /login`).toHaveURL(/\/login$/);
    }
  });
});
