import { type Locator, type Page } from '@playwright/test';

/** /forgot-password. Never submit a real email here: it would send a real reset mail. */
export class ForgotPasswordPage {
  readonly heading: Locator;
  readonly emailInput: Locator;
  readonly sendButton: Locator;
  readonly backToLoginLink: Locator;

  constructor(readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Forgot Password?' });
    this.emailInput = page.getByPlaceholder('Enter your email address');
    this.sendButton = page.getByRole('button', { name: /Send Reset Link/ });
    this.backToLoginLink = page.getByRole('link', { name: /Back to Login/ });
  }

  async goto() {
    await this.page.goto('/forgot-password');
  }
}
