import { type Locator, type Page } from '@playwright/test';

/**
 * /settings/data-preferences
 * SAFETY: "Delete matching", "Delete selected", "Delete all records" and
 * "Clear all my data" destroy real data. Tests may check them, but must NEVER click them.
 */
export class DataPreferencesPage {
  readonly heading: Locator;
  readonly main: Locator;
  readonly refreshButton: Locator;
  readonly overview: Locator;
  readonly downloadCsvButton: Locator;
  readonly exportAllButton: Locator;
  readonly deleteMatchingButton: Locator;
  readonly deleteSelectedButton: Locator;
  readonly deleteAllRecordsButton: Locator;
  readonly clearAllDataButton: Locator;
  readonly recordCheckboxes: Locator;
  readonly nextPageButton: Locator;
  readonly previousPageButton: Locator;
  readonly pageIndicator: Locator;

  constructor(readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Data Preferences', level: 2 });
    this.main = page.getByRole('main').first();
    this.refreshButton = page.getByRole('button', { name: 'Refresh' });
    this.overview = page.getByRole('region', { name: 'Your data overview' });
    this.downloadCsvButton = page.getByRole('button', { name: 'Download CSV' });
    this.exportAllButton = page.getByRole('button', { name: 'Export all data' });
    this.deleteMatchingButton = page.getByRole('button', { name: 'Delete matching' });
    this.deleteSelectedButton = page.getByRole('button', { name: 'Delete selected' });
    this.deleteAllRecordsButton = page.getByRole('button', { name: 'Delete all records' });
    this.clearAllDataButton = page.getByRole('button', { name: 'Clear all my data' });
    this.recordCheckboxes = page.getByRole('checkbox', { name: /^Select record from/ });
    this.nextPageButton = page.getByRole('button', { name: 'Next', exact: true });
    this.previousPageButton = page.getByRole('button', { name: 'Previous', exact: true });
    this.pageIndicator = page.getByText(/Page \d+ of \d+/);
  }

  async goto() {
    await this.page.goto('/settings/data-preferences');
  }
}
