# EcoRoute AI: Playwright test suite

End-to-end tests for **EcoRoute AI** (<https://ecorouteai.com>), a waste-collection prediction and
route-optimization web app for Barangay Talamban, Cebu City. Built with Playwright + TypeScript.

## Setup

```bash
npm install
npx playwright install --with-deps chromium
cp .env.example .env.test      # then put the demo account in .env.test
```

`.env.test` (git-ignored):

```
TEST_USER_USERNAME=<username or email>
TEST_USER_PASSWORD=<password>
BASE_URL=https://ecorouteai.com
```

## Run

| Command | What it does |
| --- | --- |
| `npm test` | All tests, headless |
| `npm run test:public` | Logged-out tests only |
| `npm run test:app` | Logged-in tests (logs in once first) |
| `npx playwright test -g "TC-07"` | One test by its ID |
| `npm run report` | Serve the HTML report (Codespaces: open the forwarded port) |
| `npm run matrix` | Rebuild the Test Case Matrix below from the test titles |
| `npm run typecheck` | Check TypeScript |

Failures keep a **screenshot, a video and a trace** in `test-results/` and in the HTML report.

## Structure

```
playwright.config.ts          projects: setup, public (logged out), app (logged in)
tests/
  auth.setup.ts               logs in once, saves the session
  constants.ts                shared paths and the protected-route list
  fixtures/index.ts           page objects + blockWrites + failBackend helpers
  pages/                      page objects / component objects (locators and actions, no asserts)
  public/                     logged-out specs
  app/                        logged-in specs
scripts/generate-matrix.mjs   builds the matrix from the test titles
scripts/discover.mjs          optional: maps the site's buttons, links and inputs
docs/TEST_CASE_MATRIX.md      same matrix as below
```

## Standards followed

- **Page Object Model + fixtures**: locators and actions live in `tests/pages/`; specs only describe behaviour.
- **User-facing locators**: `getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`. No CSS or XPath chains.
- **Web-first assertions** only (`await expect(locator)...`). No `waitForTimeout`.
- **Independent tests**: no test depends on another; all can run alone or in parallel.
- **Safe on a live site**: nothing clicks *Start Operation*, *Delete Account*, *Delete all records*,
  *Clear all my data*, *Log Out of All Other Devices* or a real password change. Signup and forgot-password
  never submit real data (`blockWrites`, empty or invalid input only). The wrong-login test uses a
  non-existing username so the demo account cannot be locked.

## Coverage map

| Assignment area | EcoRoute AI feature | Tests |
| --- | --- | --- |
| Authentication & session | Login, signup, forgot password, logout, route guard | TC-01 to TC-16 |
| Route search, planning & options | Route Planning page (areas, trucks, route table, search, map) | TC-32 to TC-37 |
| Trip details & actions | Waste Data analytics, dashboard summaries, route details table | TC-19 to TC-31 |
| Account, history & error/responsive | Settings, Data Preferences, 500/offline mocks, mobile viewports | TC-38 to TC-57 |

EcoRoute AI plans **garbage-collection routes**, so the assignment's "origin/destination, transport mode,
eco-score" scenarios were mapped to its real equivalents (collection areas, trucks, predicted waste,
stops, distance, ETA).

## Test Case Matrix

<!-- MATRIX:START -->
**57 test cases** (High: 23, Medium: 24, Low: 10)

| Test Case ID | Title | Module / Feature Area | Priority | Spec File |
| --- | --- | --- | --- | --- |
| TC-01 | login page shows username, password, remember me, login button and account links | Authentication & Session | High | `tests/public/login.spec.ts` |
| TC-02 | password visibility toggle switches the field between hidden and visible | Authentication & Session | Medium | `tests/public/login.spec.ts` |
| TC-03 | empty submit keeps the user on /login | Authentication & Session | High | `tests/public/login.spec.ts` |
| TC-04 | unknown account shows an error and stays on /login | Authentication & Session | High | `tests/public/login.spec.ts` |
| TC-05 | Sign up link opens /signup | Authentication & Session | Low | `tests/public/login.spec.ts` |
| TC-06 | Forgot password link opens /forgot-password | Authentication & Session | Low | `tests/public/login.spec.ts` |
| TC-07 | valid credentials open the dashboard | Authentication & Session | High | `tests/public/session.spec.ts` |
| TC-08 | logout returns to /login and blocks protected pages | Authentication & Session | High | `tests/public/session.spec.ts` |
| TC-09 | every protected page redirects to /login when logged out | Authentication & Session | High | `tests/public/route-guard.spec.ts` |
| TC-10 | signup page shows every registration field and the terms checkbox | Account Registration | Medium | `tests/public/signup.spec.ts` |
| TC-11 | empty submit keeps the user on /signup | Account Registration | High | `tests/public/signup.spec.ts` |
| TC-12 | mismatched passwords do not create an account | Account Registration | High | `tests/public/signup.spec.ts` |
| TC-13 | Log In link returns to /login | Account Registration | Low | `tests/public/signup.spec.ts` |
| TC-14 | forgot password page shows the email field and send button | Authentication & Session | Medium | `tests/public/forgot-password.spec.ts` |
| TC-15 | empty submit keeps the user on /forgot-password | Authentication & Session | Medium | `tests/public/forgot-password.spec.ts` |
| TC-16 | Back to Login link returns to /login | Authentication & Session | Low | `tests/public/forgot-password.spec.ts` |
| TC-17 | Terms of Service lists its 13 sections | Public Pages | Low | `tests/public/legal-pages.spec.ts` |
| TC-18 | Privacy Policy lists its 17 sections | Public Pages | Low | `tests/public/legal-pages.spec.ts` |
| TC-19 | dashboard shows its title and the four summary cards | Dashboard & Navigation | High | `tests/app/dashboard.spec.ts` |
| TC-20 | waste collection history can move back and forward by 7 days | Dashboard & Navigation | Medium | `tests/app/dashboard.spec.ts` |
| TC-21 | AI insight and collection map sections are displayed | Dashboard & Navigation | Medium | `tests/app/dashboard.spec.ts` |
| TC-22 | sidebar shows navigation links, upcoming items and logout | Dashboard & Navigation | High | `tests/app/dashboard.spec.ts` |
| TC-23 | Waste Data sidebar link opens /waste-data | Dashboard & Navigation | High | `tests/app/dashboard.spec.ts` |
| TC-24 | Route Planning sidebar link opens /route-planning | Dashboard & Navigation | High | `tests/app/dashboard.spec.ts` |
| TC-25 | Settings sidebar link opens the account settings | Dashboard & Navigation | High | `tests/app/dashboard.spec.ts` |
| TC-26 | page shows its title and the import, filter and export actions | Waste Data | High | `tests/app/waste-data.spec.ts` |
| TC-27 | summary cards for total, average, highest area and collection areas are shown | Waste Data | Medium | `tests/app/waste-data.spec.ts` |
| TC-28 | Area Parameters lists the predefined Talamban collection areas | Waste Data | Medium | `tests/app/waste-data.spec.ts` |
| TC-29 | waste type filter offers all four options | Waste Data | Medium | `tests/app/waste-data.spec.ts` |
| TC-30 | choosing a waste type updates the filter | Waste Data | Medium | `tests/app/waste-data.spec.ts` |
| TC-31 | searching for an unknown area shows the empty state | Waste Data | Medium | `tests/app/waste-data.spec.ts` |
| TC-32 | page shows its title, date picker and planning actions | Route Planning | High | `tests/app/route-planning.spec.ts` |
| TC-33 | Start Operation is enabled while Collection Report is disabled before any operation | Route Planning | Medium | `tests/app/route-planning.spec.ts` |
| TC-34 | summary cards show active routes, vehicles, distance and collection window | Route Planning | Medium | `tests/app/route-planning.spec.ts` |
| TC-35 | Route Details table has all nine column headers | Route Planning | High | `tests/app/route-planning.spec.ts` |
| TC-36 | searching for an unknown route shows the no routes message | Route Planning | Medium | `tests/app/route-planning.spec.ts` |
| TC-37 | map zoom controls work and the route legend is shown | Route Planning | Low | `tests/app/route-planning.spec.ts` |
| TC-38 | account page shows the profile details and account actions | Account & Settings | High | `tests/app/settings.spec.ts` |
| TC-39 | Edit profile switches the profile into edit mode | Account & Settings | Medium | `tests/app/settings.spec.ts` |
| TC-40 | Change Password link opens the security settings | Account & Settings | Low | `tests/app/settings.spec.ts` |
| TC-41 | security page shows the change password form and its requirements | Account & Settings | High | `tests/app/settings.spec.ts` |
| TC-42 | updating the password with empty fields changes nothing | Account & Settings | High | `tests/app/settings.spec.ts` |
| TC-43 | a mismatched confirmation password is not accepted | Account & Settings | High | `tests/app/settings.spec.ts` |
| TC-44 | optional two-factor authentication section offers an enable button | Account & Settings | Low | `tests/app/settings.spec.ts` |
| TC-45 | login sessions section shows this device and the login history | Account & Settings | Medium | `tests/app/settings.spec.ts` |
| TC-46 | data overview and export options are displayed | Data Preferences | Medium | `tests/app/data-preferences.spec.ts` |
| TC-47 | delete buttons are disabled until records are chosen | Data Preferences | High | `tests/app/data-preferences.spec.ts` |
| TC-48 | selecting a record enables Delete selected and unselecting disables it | Data Preferences | Medium | `tests/app/data-preferences.spec.ts` |
| TC-49 | pagination moves between pages of waste records | Data Preferences | Low | `tests/app/data-preferences.spec.ts` |
| TC-50 | Download CSV delivers a .csv file | Data Preferences | Medium | `tests/app/data-preferences.spec.ts` |
| TC-51 | Data Preferences survives a 500 error when refreshing | Error & Network States | High | `tests/app/error-states.spec.ts` |
| TC-52 | Data Preferences survives losing the internet connection | Error & Network States | Medium | `tests/app/error-states.spec.ts` |
| TC-53 | login stays usable when the server answers 500 | Error & Network States | High | `tests/public/error-states.spec.ts` |
| TC-54 | login form is fully visible on a mobile screen | Responsive Layout | Medium | `tests/public/responsive.spec.ts` |
| TC-55 | signup form is fully visible on a mobile screen | Responsive Layout | Medium | `tests/public/responsive.spec.ts` |
| TC-56 | dashboard content is visible on a mobile screen | Responsive Layout | Medium | `tests/app/responsive.spec.ts` |
| TC-57 | route planning content is visible on a mobile screen | Responsive Layout | Medium | `tests/app/responsive.spec.ts` |
<!-- MATRIX:END -->
