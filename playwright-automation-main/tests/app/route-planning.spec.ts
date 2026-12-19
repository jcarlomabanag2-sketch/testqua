import { test, expect } from '../fixtures';

// Nothing here clicks "Start Operation": that would create a real operation record.
test.describe('Route Planning: collection route optimizer', () => {
  test.beforeEach(async ({ routePlanningPage }) => {
    await routePlanningPage.goto();
    await expect(routePlanningPage.heading).toBeVisible({ timeout: 20_000 });
  });

  test('TC-32: page shows its title, date picker and planning actions', { tag: '@High' }, async ({ routePlanningPage }) => {
    await expect(routePlanningPage.main).toContainText(/Generate and optimize garbage collection routes/, { useInnerText: true });
    await expect(routePlanningPage.dateButton).toBeVisible();
    await expect(routePlanningPage.viewAreasButton).toBeVisible();
    await expect(routePlanningPage.viewTrucksButton).toBeVisible();
    await expect(routePlanningPage.startOperationButton).toBeVisible();
  });

  test('TC-33: Start Operation is enabled while Collection Report is disabled before any operation', { tag: '@Medium' }, async ({ routePlanningPage }) => {
    await expect(routePlanningPage.startOperationButton).toBeEnabled();
    await expect(routePlanningPage.collectionReportButton).toBeDisabled();
  });

  test('TC-34: summary cards show active routes, vehicles, distance and collection window', { tag: '@Medium' }, async ({ routePlanningPage }) => {
    for (const label of [/active routes/i, /vehicles deployed/i, /total distance/i, /collection window/i]) {
      await expect(routePlanningPage.main).toContainText(label, { useInnerText: true });
    }
  });

  test('TC-35: Route Details table has all nine column headers', { tag: '@High' }, async ({ routePlanningPage }) => {
    await expect(routePlanningPage.routeDetailsHeading).toBeVisible();
    for (const header of ['Route ID', 'Collection Areas', 'Vehicle', 'Predicted Waste', 'Stops', 'Distance', 'Status', 'ETA', 'Actions']) {
      await expect(routePlanningPage.columnHeader(header)).toBeVisible();
    }
  });

  test('TC-36: searching for an unknown route shows the no routes message', { tag: '@Medium' }, async ({ routePlanningPage }) => {
    await routePlanningPage.searchInput.fill('zzz-no-such-route');
    await expect(routePlanningPage.noRoutesMessage).toBeVisible();
  });

  test('TC-37: map zoom controls work and the route legend is shown', { tag: '@Low' }, async ({ page, routePlanningPage }) => {
    await expect(routePlanningPage.legendHeading).toBeVisible();
    await expect(routePlanningPage.main).toContainText('Collection Stop', { useInnerText: true });
    await routePlanningPage.zoomIn.click();
    await routePlanningPage.zoomOut.click();
    await expect(page).toHaveURL(/\/route-planning/);
    await expect(routePlanningPage.heading).toBeVisible();
  });
});
