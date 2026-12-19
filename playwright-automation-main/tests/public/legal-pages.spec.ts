import { test, expect } from '../fixtures';

test.describe('Public Pages: Terms and Privacy', () => {
  test('TC-17: Terms of Service lists its 13 sections', { tag: '@Low' }, async ({ legalPage }) => {
    await legalPage.goto('/terms-of-service');
    await expect(legalPage.heading('Terms of Service')).toBeVisible();
    await expect(legalPage.sectionButtons).toHaveCount(13);
  });

  test('TC-18: Privacy Policy lists its 17 sections', { tag: '@Low' }, async ({ legalPage }) => {
    await legalPage.goto('/privacy-policy');
    await expect(legalPage.heading('Privacy Policy')).toBeVisible();
    await expect(legalPage.sectionButtons).toHaveCount(17);
  });
});
