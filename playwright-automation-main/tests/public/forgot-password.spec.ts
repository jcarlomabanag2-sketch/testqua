import { test, expect } from '../fixtures';

// No test submits a valid email: that would send a real password-reset message.
test.describe('Authentication & Session: Forgot password page', () => {
  test.beforeEach(async ({ forgotPasswordPage }) => {
    await forgotPasswordPage.goto();
  });

  test('TC-14: forgot password page shows the email field and send button', { tag: '@Medium' }, async ({ forgotPasswordPage }) => {
    await expect(forgotPasswordPage.heading).toBeVisible();
    await expect(forgotPasswordPage.emailInput).toBeVisible();
    await expect(forgotPasswordPage.sendButton).toBeEnabled();
  });

  test('TC-15: empty submit keeps the user on /forgot-password', { tag: '@Medium' }, async ({ page, forgotPasswordPage }) => {
    await forgotPasswordPage.sendButton.click();
    await expect(page).toHaveURL(/\/forgot-password$/);
  });

  test('TC-16: Back to Login link returns to /login', { tag: '@Low' }, async ({ page, forgotPasswordPage }) => {
    await forgotPasswordPage.backToLoginLink.click();
    await expect(page).toHaveURL(/\/login$/);
  });
});
