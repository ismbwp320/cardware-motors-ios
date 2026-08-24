import { driver } from '@wdio/globals';
import loginPage from '../pages/LoginPage';
import homePage from '../pages/HomePage';
import { TIMEOUTS } from '../constants/timeouts';

/**
 * Cross-page user journeys ("flows"/"tasks").
 *
 * Page objects own actions on a single screen; a flow orchestrates several pages
 * into a reusable journey. Keeping this out of the page objects avoids Login ↔
 * Home import coupling and keeps each page single-responsibility.
 */

/**
 * Log in only if not already authenticated — idempotent login.
 *
 * With `appium:noReset: true`, a session from a previous run can leave the app
 * already signed in, so it launches straight to Home instead of Login. Trying to
 * log in again would then fail (there is no login form). This waits for the app
 * to settle on EITHER screen after the splash, and logs in only when the Login
 * screen is the one showing.
 */
export async function ensureLoggedIn(username: string, password: string): Promise<void> {
  // Cold start / WebDriverAgent boot means neither screen is up immediately. Poll
  // with instant, non-throwing checks until whichever screen the app lands on
  // appears — allowing the full app-boot budget (long), not a short one. (The
  // previous version capped this at `short`, which could expire before a cold
  // start finished and fail with a misleading "neither screen appeared".)
  await driver.waitUntil(
    async () => (await homePage.isDisplayed()) || (await loginPage.isDisplayed()),
    {
      timeout: TIMEOUTS.long,
      interval: 500,
      timeoutMsg: 'Neither the Home screen nor the Login screen appeared after app launch.',
    },
  );

  if (await homePage.isDisplayed()) {
    // Already signed in from a previous session — do not log in again.
    return;
  }

  await loginPage.login(username, password);
  await homePage.waitUntilLoaded();
}

/**
 * Sign out and confirm the app returned to the Login screen — symmetric to
 * `ensureLoggedIn`.
 *
 * Assumes we're signed in and on Home (the caller navigates there first). After
 * the sign-out confirmation the app returns to Login; the long wait absorbs that
 * transition. Callers can then assert with `loginPage.verifyLoaded()`.
 */
export async function logOut(): Promise<void> {
  await homePage.signOut();
  await loginPage.open();
}
