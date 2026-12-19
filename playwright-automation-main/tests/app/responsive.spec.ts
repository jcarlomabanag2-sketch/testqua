import { test, expect } from '../fixtures';

test.describe('Responsive Layout: logged-in pages on a phone (375x812)', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('TC-56: dashboard content is visible on a mobile screen', { tag: '@Medium' }, async ({ dashboardPage }) => {
    await dashboardPage.goto();
    await expect(dashboardPage.heading).toBeVisible();
    await expect(dashboardPage.historyHeading).toBeVisible();
  });

  test('TC-57: route planning content is visible on a mobile screen', { tag: '@Medium' }, async ({ routePlanningPage }) => {
    await routePlanningPage.goto();
    await expect(routePlanningPage.heading).toBeVisible({ timeout: 20_000 });
    await expect(routePlanningPage.startOperationButton).toBeVisible();
  });
});
