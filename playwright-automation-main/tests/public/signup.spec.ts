import { test, expect } from '../fixtures';

// Every test that clicks "Sign Up" uses `blockWrites`, so no real account can ever be created.
test.describe('Account Registration: Signup page', () => {
  test.beforeEach(async ({ signupPage }) => {
    await signupPage.goto();
  });

  test('TC-10: signup page shows every registration field and the terms checkbox', { tag: '@Medium' }, async ({ signupPage }) => {
    await expect(signupPage.heading).toBeVisible();
    await expect(signupPage.fullNameInput).toBeVisible();
    await expect(signupPage.emailInput).toBeVisible();
    await expect(signupPage.usernameInput).toBeVisible();
    await expect(signupPage.passwordInput).toBeVisible();
    await expect(signupPage.confirmPasswordInput).toBeVisible();
    await expect(signupPage.agreeCheckbox).toBeVisible();
    await expect(signupPage.signUpButton).toBeEnabled();
  });

  test('TC-11: empty submit keeps the user on /signup', { tag: '@High' }, async ({ page, signupPage, blockWrites }) => {
    void blockWrites;
    await signupPage.signUpButton.click();
    await expect(page).toHaveURL(/\/signup$/);
    await expect(signupPage.heading).toBeVisible();
  });

  test('TC-12: mismatched passwords do not create an account', { tag: '@High' }, async ({ page, signupPage, blockWrites }) => {
    void blockWrites;
    const stamp = Date.now();
    await signupPage.fullNameInput.fill('QA Probe');
    await signupPage.emailInput.fill(`qa-probe-${stamp}@example.com`);
    await signupPage.usernameInput.fill(`qa_probe_${stamp}`);
    await signupPage.passwordInput.fill('Abcdef123!');
    await signupPage.confirmPasswordInput.fill('Different999!');
    await signupPage.agreeCheckbox.check({ force: true });
    await signupPage.signUpButton.click();

    await expect(page).toHaveURL(/\/signup$/);
    await expect(page.getByText(/account (was )?created|check your email|verify your email/i)).toHaveCount(0);
  });

  test('TC-13: Log In link returns to /login', { tag: '@Low' }, async ({ page, signupPage }) => {
    await signupPage.loginLink.click();
    await expect(page).toHaveURL(/\/login$/);
  });
});
