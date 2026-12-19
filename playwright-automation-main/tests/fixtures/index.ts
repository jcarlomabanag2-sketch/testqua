import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { SignupPage } from '../pages/signup.page';
import { ForgotPasswordPage } from '../pages/forgot-password.page';
import { LegalPage } from '../pages/legal.page';
import { Sidebar } from '../pages/sidebar.component';
import { DashboardPage } from '../pages/dashboard.page';
import { WasteDataPage } from '../pages/waste-data.page';
import { RoutePlanningPage } from '../pages/route-planning.page';
import { AccountSettingsPage } from '../pages/account-settings.page';
import { SecuritySettingsPage } from '../pages/security-settings.page';
import { DataPreferencesPage } from '../pages/data-preferences.page';

/**
 * Every spec imports `test` and `expect` from here (not from '@playwright/test').
 * Each test gets its own fresh page objects, so tests never share state.
 */
type Fixtures = {
  loginPage: LoginPage;
  signupPage: SignupPage;
  forgotPasswordPage: ForgotPasswordPage;
  legalPage: LegalPage;
  sidebar: Sidebar;
  dashboardPage: DashboardPage;
  wasteDataPage: WasteDataPage;
  routePlanningPage: RoutePlanningPage;
  accountSettings: AccountSettingsPage;
  securitySettings: SecuritySettingsPage;
  dataPreferences: DataPreferencesPage;
  /** Aborts every request that would save data (POST/PUT/PATCH/DELETE). Use in public form tests. */
  blockWrites: void;
  /** Call it inside a test: every API (fetch/xhr) call after that returns the given error status. */
  failBackend: (status?: number) => Promise<void>;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  signupPage: async ({ page }, use) => use(new SignupPage(page)),
  forgotPasswordPage: async ({ page }, use) => use(new ForgotPasswordPage(page)),
  legalPage: async ({ page }, use) => use(new LegalPage(page)),
  sidebar: async ({ page }, use) => use(new Sidebar(page)),
  dashboardPage: async ({ page }, use) => use(new DashboardPage(page)),
  wasteDataPage: async ({ page }, use) => use(new WasteDataPage(page)),
  routePlanningPage: async ({ page }, use) => use(new RoutePlanningPage(page)),
  accountSettings: async ({ page }, use) => use(new AccountSettingsPage(page)),
  securitySettings: async ({ page }, use) => use(new SecuritySettingsPage(page)),
  dataPreferences: async ({ page }, use) => use(new DataPreferencesPage(page)),

  blockWrites: async ({ page }, use) => {
    await page.route('**/*', (route) => {
      const method = route.request().method();
      return method === 'GET' || method === 'HEAD' ? route.continue() : route.abort();
    });
    await use();
  },

  failBackend: async ({ page }, use) => {
    await use(async (status = 500) => {
      await page.route('**/*', async (route) => {
        const req = route.request();
        const isApiCall =
          ['fetch', 'xhr'].includes(req.resourceType()) && !req.url().includes('/cdn-cgi/');
        if (!isApiCall) return route.continue();
        await route.fulfill({
          status,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'Mocked server failure' }),
        });
      });
    });
  },
});

export { expect };

/** Test account from .env.test. The login box accepts a username or an email. */
export const credentials = {
  username: process.env.TEST_USER_USERNAME || process.env.TEST_USER_EMAIL || '',
  password: process.env.TEST_USER_PASSWORD || '',
  get present() {
    return Boolean(this.username && this.password);
  },
};
