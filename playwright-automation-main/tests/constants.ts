/** Saved logged-in session, written by auth.setup.ts and read by the `app` project. Git-ignored. */
export const AUTH_FILE = 'playwright/.auth/user.json';

/** Pages that must send a logged-out visitor to /login. */
export const PROTECTED_ROUTES = [
  '/dashboard',
  '/waste-data',
  '/route-planning',
  '/settings/account',
  '/settings/security',
  '/settings/data-preferences',
] as const;
