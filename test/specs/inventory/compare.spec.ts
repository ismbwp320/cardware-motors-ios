import inventoryPage from '../../pages/InventoryPage';
import comparePage from '../../pages/ComparePage';
import tabBar from '../../components/TabBar';
import { ensureLoggedIn } from '../../flows/authFlow';
import { getCredentials } from '../../data/testData';

/**
 * Vehicle comparison flow — migrated from the legacy `inventory_flow.js`.
 *
 * Navigates in once (in `before`): log in → Inventory → select a vehicle → open
 * the Compare screen. Each test then verifies one concern, and the comparison is
 * emptied in `after` via "Clear All".
 *
 * The legacy file also drove the PDF export and Book Test Drive confirmations,
 * but those hand off to OS/native surfaces (the PDF viewer, a booking dialog)
 * whose selectors were unverified guesses. `ComparePage` exposes `exportToPdf()`
 * and `bookTestDrive()` for the in-app taps; asserting on the native follow-ups
 * is left for a live-device run.
 *
 * Tags: @Regression
 */
describe('Vehicle comparison', () => {
  const { username, password } = getCredentials();

  before(async () => {
    await ensureLoggedIn(username, password);
    await tabBar.openInventory();
    await inventoryPage.waitUntilLoaded();
    await inventoryPage.selectFirstForCompare();
    await inventoryPage.openCompareView();
    await comparePage.waitUntilLoaded();
  });

  after(async () => {
    await comparePage.clearAll();
  });

  it('shows the compare screen with all tabs', async () => {
    await comparePage.verifyLoaded();
  });

  it('switches between the comparison tabs', async () => {
    await comparePage.openVisualsTab();
    await comparePage.openDifferencesTab();
    await comparePage.openInsightsTab();
    await comparePage.openSpecsTab();
    await comparePage.verifyLoaded();
  });

  it('toggles “highlight unique differences”', async () => {
    await comparePage.toggleHighlightDifferences();
    // Toggling stays on the compare screen.
    await comparePage.verifyLoaded();
  });

  it('presents and dismisses the share sheet', async () => {
    await comparePage.shareAndDismiss();
    await comparePage.verifyLoaded();
  });
});
