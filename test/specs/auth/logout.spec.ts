import homePage from '../../pages/HomePage';
import loginPage from '../../pages/LoginPage';
import tabBar from '../../components/TabBar';
import { ensureLoggedIn, logOut } from '../../flows/authFlow';
import { getCredentials } from '../../data/testData';

/**
 * Logout flow — migrated from the legacy `logout_flow.js`.
 *
 * The legacy suite tapped Home → Sign Out → confirm through an error-swallowing
 * click helper, between fixed `driver.pause`s, and asserted nothing — so it would
 * "pass" even if sign-out silently failed. This rebuild:
 *  - reuses `ensureLoggedIn` (logs in only if needed), then starts from Home;
 *  - signs out via the `logOut` flow (Home sign-out + confirmation dialog);
 *  - asserts the app actually returned to the Login screen.
 *
 * Flagged for the first device run (unverified in the legacy):
 *  - the confirmation button label `~Sign out` (see selectors.home.signOutConfirm);
 *  - that sign-out is reachable directly from Home (no drawer) — see HomePage.signOut.
 *
 * Tags: @Smoke @Regression
 */
describe('Logout', () => {
  const { username, password } = getCredentials();

  before(async () => {
    await ensureLoggedIn(username, password);
  });

  it('signs out from Home and returns to the Login screen', async () => {
    // Precondition: signed in and on Home.
    await tabBar.openHome();
    await homePage.verifyHomeScreen();

    await logOut();

    await loginPage.verifyLoaded();
  });
});
