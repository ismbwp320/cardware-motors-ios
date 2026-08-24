import homePage from '../../pages/HomePage';
import { ensureLoggedIn } from '../../flows/authFlow';
import { getCredentials } from '../../data/testData';

/**
 * Log in with valid credentials and verify the Home screen.
 *
 * Login is idempotent: `ensureLoggedIn` logs in only when the app launches on the
 * Login screen. If a previous session left it already signed in (noReset), it
 * skips the login steps instead of failing — see test/flows/authFlow.ts.
 * For a run that always exercises the login form, set `NO_RESET=false`.
 *
 * The test reads as a business flow — all implementation detail lives in the
 * page objects, flows, helpers, and selectors.
 */
describe('Authentication', () => {
  const { username, password } = getCredentials();

  it('logs in with valid credentials and lands on the Home screen', async () => {
    await ensureLoggedIn(username, password);
    await homePage.verifyHomeScreen();
  });
});
