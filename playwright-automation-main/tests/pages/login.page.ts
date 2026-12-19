import { type Locator, type Page } from '@playwright/test';

/** /login. Page objects find and do; specs check (no `expect` here). */
export class LoginPage {
  readonly heading: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly passwordToggle: Locator;
  readonly rememberMe: Locator;
  readonly loginButton: Locator;
  readonly signupLink: Locator;
  readonly forgotPasswordLink: Locator;
  readonly errorMessage: Locator;
  readonly illustration: Locator;

  constructor(readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Welcome Back' });
    this.usernameInput = page.getByLabel('Username', { exact: true });
    // exact: true, otherwise "Show or hide password" (the eye button) also matches.
    this.passwordInput = page.getByLabel('Password', { exact: true });
    this.passwordToggle = page.getByRole('button', { name: 'Show or hide password' });
    this.rememberMe = page.getByRole('checkbox', { name: 'Remember me' });
    this.loginButton = page.getByRole('button', { name: 'Log In', exact: true });
    this.signupLink = page.getByRole('link', { name: 'Sign up', exact: true });
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot password?' });
    this.errorMessage = page
      .getByRole('alert')
      .or(page.getByText(/invalid|incorrect|wrong|not found|failed|do(es)? not match|try again/i))
      .first();
    this.illustration = page.getByRole('img', { name: /smarter routes for Barangay Talamban/i });
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
