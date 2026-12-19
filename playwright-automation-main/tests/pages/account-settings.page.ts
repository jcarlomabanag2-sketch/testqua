import { type Locator, type Page } from '@playwright/test';

/** /settings/account */
export class AccountSettingsPage {
  readonly heading: Locator;
  readonly main: Locator;
  readonly editProfileButton: Locator;
  readonly changePasswordLink: Locator;
  readonly deleteAccountButton: Locator;
  /** Appears after "Edit profile": a field, or a Save / Cancel button. */
  readonly editControls: Locator;

  constructor(readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Account Information' });
    this.main = page.getByRole('main').first();
    this.editProfileButton = page.getByRole('button', { name: 'Edit profile' });
    this.changePasswordLink = page.getByRole('link', { name: 'Change Password' });
    // Never click this in tests: it deletes the account.
    this.deleteAccountButton = page.getByRole('button', { name: 'Delete Account' });
    this.editControls = page
      .getByRole('button', { name: /^(save|cancel|update)/i })
      .or(page.getByRole('textbox'))
      .first();
  }

  async goto() {
    await this.page.goto('/settings/account');
  }
}
