import { type Locator, type Page } from '@playwright/test';

/** /signup. Tests that click "Sign Up" must use the `blockWrites` fixture so no real account is created. */
export class SignupPage {
  readonly heading: Locator;
  readonly fullNameInput: Locator;
  readonly emailInput: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly agreeCheckbox: Locator;
  readonly signUpButton: Locator;
  readonly loginLink: Locator;

  constructor(readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Create an account' });
    this.fullNameInput = page.getByLabel('Full Name', { exact: true });
    this.emailInput = page.getByLabel('Email Address', { exact: true });
    this.usernameInput = page.getByLabel('Username', { exact: true });
    this.passwordInput = page.getByLabel('Password', { exact: true });
    this.confirmPasswordInput = page.getByLabel('Confirm Password', { exact: true });
    this.agreeCheckbox = page.getByRole('checkbox', { name: /I agree to the Terms of Service/ });
    this.signUpButton = page.getByRole('button', { name: 'Sign Up', exact: true });
    this.loginLink = page.getByRole('link', { name: 'Log In', exact: true });
  }

  async goto() {
    await this.page.goto('/signup');
  }
}
