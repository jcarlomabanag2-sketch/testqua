import { test, expect } from '../fixtures';

// Nothing here saves a profile change, changes the password, deletes the account
// or ends other sessions.
test.describe('Account & Settings: profile and security', () => {
  test('TC-38: account page shows the profile details and account actions', { tag: '@High' }, async ({ accountSettings }) => {
    await accountSettings.goto();
    await expect(accountSettings.heading).toBeVisible();
    for (const label of [/Full Name/, /Email Address\s*\S+@\S+/, /Username/, /Role/]) {
      await expect(accountSettings.main).toContainText(label, { useInnerText: true });
    }
    await expect(accountSettings.editProfileButton).toBeVisible();
    await expect(accountSettings.deleteAccountButton).toBeVisible();
  });

  test('TC-39: Edit profile switches the profile into edit mode', { tag: '@Medium' }, async ({ accountSettings }) => {
    await accountSettings.goto();
    await expect(accountSettings.heading).toBeVisible();
    await accountSettings.editProfileButton.click();
    await expect(accountSettings.editControls).toBeVisible();
  });

  test('TC-40: Change Password link opens the security settings', { tag: '@Low' }, async ({ page, accountSettings }) => {
    await accountSettings.goto();
    await accountSettings.changePasswordLink.click();
    await expect(page).toHaveURL(/\/settings\/security$/);
  });

  test('TC-41: security page shows the change password form and its requirements', { tag: '@High' }, async ({ securitySettings }) => {
    await securitySettings.goto();
    await expect(securitySettings.changePasswordHeading).toBeVisible();
    await expect(securitySettings.currentPassword).toBeVisible();
    await expect(securitySettings.newPassword).toBeVisible();
    await expect(securitySettings.confirmNewPassword).toBeVisible();
    await expect(securitySettings.updatePasswordButton).toBeVisible();
    for (const rule of ['At least 8 characters', 'uppercase letter', 'lowercase letter', 'a number', 'special character']) {
      await expect(securitySettings.main).toContainText(rule, { useInnerText: true });
    }
  });

  test('TC-42: updating the password with empty fields changes nothing', { tag: '@High' }, async ({ page, securitySettings }) => {
    await securitySettings.goto();
    await securitySettings.updatePasswordButton.click();
    await expect(page).toHaveURL(/\/settings\/security$/);
    await expect(securitySettings.currentPassword).toHaveValue('');
    await expect(securitySettings.passwordUpdatedMessage).toHaveCount(0);
  });

  test('TC-43: a mismatched confirmation password is not accepted', { tag: '@High' }, async ({ page, securitySettings }) => {
    await securitySettings.goto();
    // The current password is deliberately wrong, so the real password can never be changed.
    await securitySettings.currentPassword.fill('Not-The-Real-Password-1!');
    await securitySettings.newPassword.fill('NewPassw0rd!');
    await securitySettings.confirmNewPassword.fill('Different1!');
    await securitySettings.updatePasswordButton.click();

    await expect(page).toHaveURL(/\/settings\/security$/);
    await expect(securitySettings.passwordUpdatedMessage).toHaveCount(0);
  });

  test('TC-44: optional two-factor authentication section offers an enable button', { tag: '@Low' }, async ({ securitySettings }) => {
    await securitySettings.goto();
    await expect(securitySettings.twoFactorHeading).toBeVisible();
    await expect(securitySettings.enableTwoFactorButton).toBeVisible();
  });

  test('TC-45: login sessions section shows this device and the login history', { tag: '@Medium' }, async ({ securitySettings }) => {
    await securitySettings.goto();
    await expect(securitySettings.sessionsHeading).toBeVisible();
    await expect(securitySettings.activeNowHeading).toBeVisible();
    await expect(securitySettings.main).toContainText(/This device/, { useInnerText: true });
    await expect(securitySettings.loginHistoryHeading).toBeVisible();
    await expect(securitySettings.logOutOtherDevicesButton).toBeVisible(); // visible only, never clicked
  });
});
