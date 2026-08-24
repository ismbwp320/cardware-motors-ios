import inventoryPage from '../../pages/InventoryPage';
import vehicleDetailsPage from '../../pages/VehicleDetailsPage';
import tabBar from '../../components/TabBar';
import { ensureLoggedIn } from '../../flows/authFlow';
import { getCredentials } from '../../data/testData';

/**
 * Inventory browse / search / filter flow — migrated from the legacy
 * `inventory_flow.js`.
 *
 * Improvements over the legacy file:
 *  - No fixed `driver.pause`s — every step waits on a condition via the page object.
 *  - Real assertions (results appear, screen stays valid) instead of blind clicks.
 *  - Failures surface — no error-swallowing `clickVisibleElement`.
 *  - Login is reused via `ensureLoggedIn`.
 *
 * Ordering note: the filter/sort test runs LAST because it narrows the result set
 * (and could empty it), which would otherwise break the favourite/details tests
 * that need a card present. The read-only tests run first on the full list.
 *
 * Tags: @Smoke @Regression
 */
describe('Inventory', () => {
  const { username, password } = getCredentials();

  before(async () => {
    await ensureLoggedIn(username, password);
    await tabBar.openInventory();
    await inventoryPage.waitUntilLoaded();
  });

  it('shows the inventory list with search and filters', async () => {
    await inventoryPage.verifyLoaded();
  });

  it('returns results when searching', async () => {
    await inventoryPage.search('Chevrolet');
    await inventoryPage.verifyHasResults();
    await inventoryPage.clearSearch();
  });

  it('adds a vehicle to favourites', async () => {
    await inventoryPage.saveFirstVehicle();
    await inventoryPage.verifyLoaded();
  });

  it('opens a vehicle’s details and returns to the list', async () => {
    await inventoryPage.openFirstVehicle();
    await vehicleDetailsPage.verifyLoaded();
    await vehicleDetailsPage.goBack();
    await inventoryPage.verifyLoaded();
  });

  it('applies the Model, Price and Body Style filters and sorts', async () => {
    await inventoryPage.filterByModel();
    await inventoryPage.filterByPrice();
    await inventoryPage.filterByBodyStyle();
    await inventoryPage.sortByPriceHighToLow();
    // The list should still be shown after filtering (nothing crashed / navigated away).
    await inventoryPage.verifyLoaded();
  });
});
