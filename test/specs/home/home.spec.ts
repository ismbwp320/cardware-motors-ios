import homePage from '../../pages/HomePage';
import tabBar from '../../components/TabBar';
import { ensureLoggedIn } from '../../flows/authFlow';
import { getCredentials } from '../../data/testData';

/**
 * Home screen — structure & smoke coverage.
 *
 * Replaces the legacy monolithic `home_flow.js`. Improvements:
 *  - Each test verifies ONE concern (header / quick actions / featured / tabs),
 *    instead of two giant "do everything" blocks.
 *  - Condition-based waits only (via the page objects) — no fixed `driver.pause`.
 *  - Real assertions with clear messages, not just clicking around.
 *  - Failures surface (no swallowed errors from the old `clickVisibleElement`).
 *  - Login is reused via `ensureLoggedIn` and never repeated per test.
 *
 * Tags: @Smoke @Regression
 */
describe('Home screen', () => {
  const { username, password } = getCredentials();

  before(async () => {
    await ensureLoggedIn(username, password);
  });

  it('shows the header with the navigation menu and greeting', async () => {
    await homePage.verifyHeader();
  });

  it('shows the Quick Actions section with all four actions', async () => {
    await homePage.verifyQuickActions();
  });

  it('reveals the Featured Inventory section when scrolled into view', async () => {
    await homePage.verifyFeaturedInventory();
  });

  it('shows the bottom tab bar (Home, Inventory, AI Search)', async () => {
    await tabBar.verifyDisplayed();
  });

  // Kept last: the only test that navigates away from Home. It returns via the
  // always-present Home tab, so earlier read-only tests are unaffected by order.
  it('opens "See all" featured inventory and returns to Home', async () => {
    await homePage.openSeeAllFeatured();
    await tabBar.openHome();
    await homePage.verifyHomeScreen();
  });




  it('opens the navigation menu and verifies the drawer content', async () => {
    await homePage.openMenu();
    await homePage.verifyDrawer();
    await homePage.closeMenu();
  });



  it('opens the navigation menu and navigates to AI Search', async () => {
    await homePage.openMenu();
    await homePage.navigateToAiSearch();
    await tabBar.openHome();
    await homePage.verifyHomeScreen();
  });

  it('opens the navigation menu and navigates to Inventory', async () => {
    await homePage.openMenu();
    await homePage.navigateToInventory();
    await tabBar.openHome();
    await homePage.verifyHomeScreen();
  });

  it('opens the navigation menu and navigates to Recalls', async () => {
    await homePage.openMenu();
    await homePage.navigateToRecalls();
    await homePage.backToHome();
    await homePage.verifyHomeScreen();
  });

  it('opens the navigation menu and navigates to Notifications', async () => {
    await homePage.openMenu();
    await homePage.navigateToNotifications();
    await homePage.backToHome();
    await homePage.verifyHomeScreen();
  });

  it('returns to Home via the Home tab', async () => {
    await tabBar.openHome();
    await homePage.verifyHomeScreen();
  });
});
