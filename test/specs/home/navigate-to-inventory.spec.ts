import loginPage from '../../pages/LoginPage';
import homePage from '../../pages/HomePage';
import inventoryPage from '../../pages/InventoryPage';
import tabBar from '../../components/TabBar';
import { getCredentials } from '../../data/testData';

/**
 * Example second test — added WITHOUT duplicating any login logic.
 *
 * It reuses LoginPage + HomePage exactly as the login spec does, then exercises
 * two brand-new pieces (the TabBar component and InventoryPage). This is the
 * pattern for every future flow: reuse the shared setup, add only what's new.
 */
describe('Inventory', () => {
  const { username, password } = getCredentials();

  before(async () => {
    await loginPage.open();
    await loginPage.login(username, password);
    await homePage.waitUntilLoaded();
  });

  it('navigates from Home to the Inventory tab', async () => {
    await tabBar.openInventory();
    await inventoryPage.verifyLoaded();
  });
});
