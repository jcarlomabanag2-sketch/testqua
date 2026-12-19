import { type Locator, type Page } from '@playwright/test';

/** Left sidebar shown on every logged-in page. No goto(): open a page first. */
export class Sidebar {
  constructor(readonly page: Page) {}

  link(name: 'Dashboard' | 'Waste Data' | 'Route Planning' | 'Settings'): Locator {
    return this.page.getByRole('link', { name, exact: true });
  }

  get navigation(): Locator {
    return this.page.getByRole('navigation').first();
  }

  get logoutButton(): Locator {
    return this.page.getByRole('button', { name: /logout/i });
  }
}
