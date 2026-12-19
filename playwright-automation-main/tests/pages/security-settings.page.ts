import { type Locator, type Page } from '@playwright/test';

/** /settings/security */
export class SecuritySettingsPage {
  readonly main: Locator;
  readonly changePasswordHeading: Locator;
  readonly currentPassword: Locator;
  readonly newPassword: Locator;
  readonly confirmNewPassword: Locator;
  readonly updatePasswordButton: Locator;
  readonly twoFactorHeading: Locator;
  readonly enableTwoFactorButton: Locator;
  readonly sessionsHeading: Locator;
  readonly activeNowHeading: Locator;
  readonly loginHistoryHeading: Locator;
  /** Never click this in tests: it ends the other sessions. */
  readonly logOutOtherDevicesButton: Locator;
  readonly passwordUpdatedMessage: Locator;

  constructor(readonly page: Page) {
    this.main = page.getByRole('main').first();
    this.changePasswordHeading = page.getByRole('heading', { name: 'Change Password' });
    this.currentPassword = page.getByLabel('Current Password', { exact: true });
    this.newPassword = page.getByLabel('New Password', { exact: true });
    this.confirmNewPassword = page.getByLabel('Confirm New Password', { exact: true });
    this.updatePasswordButton = page.getByRole('button', { name: 'Update Password' });
    this.twoFactorHeading = page.getByRole('heading', { name: /Two-Factor Authentication \(Optional\)/ });
    this.enableTwoFactorButton = page.getByRole('button', { name: 'Enable two-factor authentication' });
    this.sessionsHeading = page.getByRole('heading', { name: /Where You.re Logged In/ });
    this.activeNowHeading = page.getByRole('heading', { name: 'Active Now' });
    this.loginHistoryHeading = page.getByRole('heading', { name: /Login History/ });
    this.logOutOtherDevicesButton = page.getByRole('button', { name: 'Log Out of All Other Devices' });
    this.passwordUpdatedMessage = page.getByText(/password (has been )?(updated|changed)( successfully)?/i);
  }

  async goto() {
    await this.page.goto('/settings/security');
  }
}
