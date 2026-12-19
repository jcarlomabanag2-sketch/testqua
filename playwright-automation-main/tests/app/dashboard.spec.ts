import { test, expect } from '../fixtures';

// Runs with the saved login session (see auth.setup.ts).
test.describe('Dashboard & Navigation: Dashboard', () => {
  test.beforeEach(async ({ dashboardPage }) => {
    await dashboardPage.goto();
    await expect(dashboardPage.heading).toBeVisible();
  });

  test('TC-19: dashboard shows its title and the four summary cards', { tag: '@High' }, async ({ dashboardPage }) => {
    await expect(dashboardPage.main).toContainText(/Overview of waste collection/, { useInnerText: true });
    for (const card of ['Previous Waste', 'Previous Prediction', 'Previous Routes', 'Previous Vehicles']) {
      await expect(dashboardPage.main).toContainText(card, { useInnerText: true });
    }
  });

  test('TC-20: waste collection history can move back and forward by 7 days', { tag: '@Medium' }, async ({ page, dashboardPage }) => {
    await expect(dashboardPage.historyHeading).toBeVisible();
    await dashboardPage.previousWeek.click();
    await expect(dashboardPage.nextWeek).toBeEnabled();
    await dashboardPage.nextWeek.click();
    await expect(dashboardPage.historyHeading).toBeVisible();
    await expect(page).toHaveURL(/\/dashboard$/);
  });

  test('TC-21: AI insight and collection map sections are displayed', { tag: '@Medium' }, async ({ dashboardPage }) => {
    await expect(dashboardPage.insightHeading).toBeVisible();
    await expect(dashboardPage.main).toContainText('Collection Map', { useInnerText: true });
    await expect(dashboardPage.expandMapButton).toBeVisible();
  });

  test('TC-22: sidebar shows navigation links, upcoming items and logout', { tag: '@High' }, async ({ sidebar }) => {
    for (const name of ['Dashboard', 'Waste Data', 'Route Planning', 'Settings'] as const) {
      await expect(sidebar.link(name)).toBeVisible();
    }
    await expect(sidebar.navigation).toContainText(/Monitoring/, { useInnerText: true });
    await expect(sidebar.navigation).toContainText(/Reports/, { useInnerText: true });
    await expect(sidebar.logoutButton).toBeVisible();
  });

  test('TC-23: Waste Data sidebar link opens /waste-data', { tag: '@High' }, async ({ page, sidebar }) => {
    await sidebar.link('Waste Data').click();
    await expect(page).toHaveURL(/\/waste-data$/);
  });

  test('TC-24: Route Planning sidebar link opens /route-planning', { tag: '@High' }, async ({ page, sidebar }) => {
    await sidebar.link('Route Planning').click();
    await expect(page).toHaveURL(/\/route-planning$/);
  });

  test('TC-25: Settings sidebar link opens the account settings', { tag: '@High' }, async ({ page, sidebar }) => {
    await sidebar.link('Settings').click();
    await expect(page).toHaveURL(/\/settings\/account$/);
  });
});
