import { type Locator, type Page } from '@playwright/test';

/** /terms-of-service and /privacy-policy share the same layout (section list on the left). */
export class LegalPage {
  readonly sectionButtons: Locator;

  constructor(readonly page: Page) {
    this.sectionButtons = page.getByRole('navigation').getByRole('button');
  }

  async goto(path: '/terms-of-service' | '/privacy-policy') {
    await this.page.goto(path);
  }

  heading(name: 'Terms of Service' | 'Privacy Policy'): Locator {
    return this.page.getByRole('heading', { name, level: 2 });
  }
}
