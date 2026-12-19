import { test, expect } from '../fixtures';

// SAFETY: this page can delete real data. These tests only look, select, page and download.
// They never click any "Delete ..." or "Clear all my data" button.
test.describe('Data Preferences: export and record management', () => {
  test.beforeEach(async ({ dataPreferences }) => {
    await dataPreferences.goto();
    await expect(dataPreferences.heading).toBeVisible();
  });

  test('TC-46: data overview and export options are displayed', { tag: '@Medium' }, async ({ dataPreferences }) => {
    for (const label of [/waste records/i, /active collection areas/i, /operation history records/i, /saved AI insights/i]) {
      await expect(dataPreferences.overview).toContainText(label, { useInnerText: true });
    }
    await expect(dataPreferences.downloadCsvButton).toBeVisible();
    await expect(dataPreferences.exportAllButton).toBeVisible();
    await expect(dataPreferences.refreshButton).toBeEnabled();
  });

  test('TC-47: delete buttons are disabled until records are chosen', { tag: '@High' }, async ({ dataPreferences }) => {
    await expect(dataPreferences.deleteMatchingButton).toBeDisabled();
    await expect(dataPreferences.deleteSelectedButton).toBeDisabled();
    await expect(dataPreferences.deleteAllRecordsButton).toBeVisible(); // visible only, never clicked
    await expect(dataPreferences.clearAllDataButton).toBeVisible(); // visible only, never clicked
  });

  test('TC-48: selecting a record enables Delete selected and unselecting disables it', { tag: '@Medium' }, async ({ dataPreferences }) => {
    const firstRecord = dataPreferences.recordCheckboxes.first();
    await firstRecord.check();
    await expect(dataPreferences.main).toContainText(/1 selected/, { useInnerText: true });
    await expect(dataPreferences.deleteSelectedButton).toBeEnabled();

    await firstRecord.uncheck();
    await expect(dataPreferences.deleteSelectedButton).toBeDisabled();
  });

  test('TC-49: pagination moves between pages of waste records', { tag: '@Low' }, async ({ dataPreferences }) => {
    await expect(dataPreferences.pageIndicator).toContainText(/Page 1 of \d+/);
    await expect(dataPreferences.previousPageButton).toBeDisabled();
    await dataPreferences.nextPageButton.click();
    await expect(dataPreferences.pageIndicator).toContainText(/Page 2 of \d+/);
    await expect(dataPreferences.previousPageButton).toBeEnabled();
  });

  test('TC-50: Download CSV delivers a .csv file', { tag: '@Medium' }, async ({ page, dataPreferences }) => {
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      dataPreferences.downloadCsvButton.click(),
    ]);
    expect(download.suggestedFilename()).toMatch(/\.csv$/i);
  });
});
