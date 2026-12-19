import { test, expect } from '../fixtures';

test.describe('Responsive Layout: public pages on a phone (375x812)', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('TC-54: login form is fully visible on a mobile screen', { tag: '@Medium' }, async ({ loginPage }) => {
    await loginPage.goto();
    await expect(loginPage.heading).toBeVisible();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.signupLink).toBeVisible();
  });

  test('TC-55: signup form is fully visible on a mobile screen', { tag: '@Medium' }, async ({ signupPage }) => {
    await signupPage.goto();
    await expect(signupPage.heading).toBeVisible();
    await expect(signupPage.fullNameInput).toBeVisible();
    await expect(signupPage.confirmPasswordInput).toBeVisible();
    await signupPage.signUpButton.scrollIntoViewIfNeeded();
    await expect(signupPage.signUpButton).toBeVisible();
  });
});
