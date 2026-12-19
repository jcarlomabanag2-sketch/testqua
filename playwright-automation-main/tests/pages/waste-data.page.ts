import { type Locator, type Page } from '@playwright/test';

export class WasteDataPage {
  readonly heading: Locator;
  readonly main: Locator;
  readonly importButton: Locator;
  readonly areaFilterButton: Locator;
  readonly dateFilterButton: Locator;
  readonly exportCsvButton: Locator;
  readonly searchInput: Locator;
  readonly wasteTypeSelect: Locator;

  constructor(readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Waste Data Analytics' });
    this.main = page.getByRole('main').first();
    this.importButton = page.getByRole('button', { name: 'Import Data' });
    this.areaFilterButton = page.getByRole('button', { name: 'All Areas' });
    this.dateFilterButton = page.getByRole('button', { name: 'Last 30 Days' });
    this.exportCsvButton = page.getByRole('button', { name: 'Export CSV' });
    this.searchInput = page.getByPlaceholder('Search area...');
    this.wasteTypeSelect = page.getByRole('combobox');
  }

  async goto() {
    await this.page.goto('/waste-data');
  }

  /** A collection area name shown in the "Area Parameters" list. */
  area(name: string): Locator {
    return this.page.getByText(name, { exact: true }).first();
  }
}
