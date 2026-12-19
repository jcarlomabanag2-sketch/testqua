import { type Locator, type Page } from '@playwright/test';

export class RoutePlanningPage {
  readonly heading: Locator;
  readonly main: Locator;
  readonly dateButton: Locator;
  readonly viewAreasButton: Locator;
  readonly viewTrucksButton: Locator;
  readonly startOperationButton: Locator;
  readonly collectionReportButton: Locator;
  readonly zoomIn: Locator;
  readonly zoomOut: Locator;
  readonly legendHeading: Locator;
  readonly routeDetailsHeading: Locator;
  readonly searchInput: Locator;
  readonly noRoutesMessage: Locator;

  constructor(readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Route Planning', level: 1 });
    this.main = page.getByRole('main').first();
    this.dateButton = page.getByRole('button', { name: /Calendar/ });
    this.viewAreasButton = page.getByRole('button', { name: /View Areas/ });
    this.viewTrucksButton = page.getByRole('button', { name: /View Trucks/ });
    this.startOperationButton = page.getByRole('button', { name: 'Start Operation' });
    this.collectionReportButton = page.getByRole('button', { name: 'Collection Report' });
    this.zoomIn = page.getByRole('button', { name: 'Zoom in' });
    this.zoomOut = page.getByRole('button', { name: 'Zoom out' });
    this.legendHeading = page.getByRole('heading', { name: 'Route Legend' });
    this.routeDetailsHeading = page.getByRole('heading', { name: 'Route Details' });
    this.searchInput = page.getByPlaceholder('Search route or area...');
    this.noRoutesMessage = page.getByText(/no routes found/i);
  }

  async goto() {
    await this.page.goto('/route-planning');
  }

  columnHeader(name: string): Locator {
    return this.page.getByRole('columnheader', { name, exact: true });
  }
}
