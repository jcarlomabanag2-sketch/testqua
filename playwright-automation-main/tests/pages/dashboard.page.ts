import { type Locator, type Page } from '@playwright/test';

export class DashboardPage {
  readonly heading: Locator;
  readonly main: Locator;
  readonly historyHeading: Locator;
  readonly previousWeek: Locator;
  readonly nextWeek: Locator;
  readonly insightHeading: Locator;
  readonly expandMapButton: Locator;

  constructor(readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Dashboard', level: 1 });
    this.main = page.getByRole('main').first();
    this.historyHeading = page.getByRole('heading', { name: 'Waste Collection History' });
    this.previousWeek = page.getByRole('button', { name: 'Previous 7 days' });
    this.nextWeek = page.getByRole('button', { name: 'Next 7 days' });
    this.insightHeading = page.getByRole('heading', { name: 'EcoRoute AI Insight' });
    this.expandMapButton = page.getByRole('button', { name: 'Expand map' });
  }

  async goto() {
    await this.page.goto('/dashboard');
  }
}
