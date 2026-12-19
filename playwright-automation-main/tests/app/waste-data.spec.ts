import { test, expect } from '../fixtures';

test.describe('Waste Data: analytics page', () => {
  test.beforeEach(async ({ wasteDataPage }) => {
    await wasteDataPage.goto();
    await expect(wasteDataPage.heading).toBeVisible();
  });

  test('TC-26: page shows its title and the import, filter and export actions', { tag: '@High' }, async ({ wasteDataPage }) => {
    await expect(wasteDataPage.main).toContainText(/historical waste generation data/i, { useInnerText: true });
    await expect(wasteDataPage.importButton).toBeVisible();
    await expect(wasteDataPage.areaFilterButton).toBeVisible();
    await expect(wasteDataPage.dateFilterButton).toBeVisible();
    await expect(wasteDataPage.exportCsvButton).toBeVisible();
  });

  test('TC-27: summary cards for total, average, highest area and collection areas are shown', { tag: '@Medium' }, async ({ wasteDataPage }) => {
    for (const label of [/total waste collected/i, /average daily waste/i, /highest waste area/i, /collection areas/i]) {
      await expect(wasteDataPage.main).toContainText(label, { useInnerText: true });
    }
  });

  test('TC-28: Area Parameters lists the predefined Talamban collection areas', { tag: '@Medium' }, async ({ wasteDataPage }) => {
    await expect(wasteDataPage.main).toContainText(/Area Parameters/i, { useInnerText: true });
    for (const area of ['Gaisano Grand Mall Talamban', 'Talamban Barangay Hall', 'USC Talamban Campus']) {
      await expect(wasteDataPage.area(area)).toBeVisible();
    }
  });

  test('TC-29: waste type filter offers all four options', { tag: '@Medium' }, async ({ wasteDataPage }) => {
    await expect(wasteDataPage.wasteTypeSelect.locator('option')).toHaveText([
      'All waste types',
      'Biodegradable',
      'Non biodegradable',
      'Mixed',
    ]);
  });

  test('TC-30: choosing a waste type updates the filter', { tag: '@Medium' }, async ({ wasteDataPage }) => {
    await wasteDataPage.wasteTypeSelect.selectOption({ label: 'Biodegradable' });
    await expect(wasteDataPage.wasteTypeSelect.locator('option:checked')).toHaveText('Biodegradable');
  });

  test('TC-31: searching for an unknown area shows the empty state', { tag: '@Medium' }, async ({ wasteDataPage }) => {
    await wasteDataPage.searchInput.fill('zzz-no-such-area');
    await expect(wasteDataPage.searchInput).toHaveValue('zzz-no-such-area');
    await expect(wasteDataPage.main).toContainText(/no matching waste collection records/i, { useInnerText: true });
  });
});
