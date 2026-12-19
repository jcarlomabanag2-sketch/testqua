import { test, expect } from '../fixtures';

test.describe('Authentication & Session: Login page', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('TC-01: login page shows username, password, remember me, login button and account links', { tag: '@High' }, async ({ loginPage }) => {
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    await expect(loginPage.rememberMe).not.toBeChecked();
    await expect(loginPage.loginButton).toBeEnabled();
    await expect(loginPage.signupLink).toBeVisible();
    await expect(loginPage.forgotPasswordLink).toBeVisible();
  });

  test('TC-02: password visibility toggle switches the field between hidden and visible', { tag: '@Medium' }, async ({ loginPage }) => {
    await loginPage.passwordInput.fill('Secret123!');
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    await loginPage.passwordToggle.click();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');
    await loginPage.passwordToggle.click();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  });

  test('TC-03: empty submit keeps the user on /login', { tag: '@High' }, async ({ page, loginPage }) => {
    await loginPage.loginButton.click();
    await expect(page).toHaveURL(/\/login$/);
    await expect(loginPage.heading).toBeVisible();
  });

  test('TC-04: unknown account shows an error and stays on /login', { tag: '@High' }, async ({ page, loginPage }) => {
    // A non-existing username, so the real demo account can never get locked out.
    await loginPage.login(`no-such-user-${Date.now()}`, 'Wrong-Password-123!');
    await expect(loginPage.errorMessage).toBeVisible({ timeout: 30_000 });
    await expect(page).toHaveURL(/\/login$/);
  });

  test('TC-05: Sign up link opens /signup', { tag: '@Low' }, async ({ page, loginPage }) => {
    await loginPage.signupLink.click();
    await expect(page).toHaveURL(/\/signup$/);
  });

  test('TC-06: Forgot password link opens /forgot-password', { tag: '@Low' }, async ({ page, loginPage }) => {
    await loginPage.forgotPasswordLink.click();
    await expect(page).toHaveURL(/\/forgot-password$/);
  });
});
