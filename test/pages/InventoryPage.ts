import { $, expect } from '@wdio/globals';
import { BasePage } from './BasePage';
import { selectors } from '../constants/selectors';

/**
 * Page object for the Inventory screen. Used by the "second test" example to
 * show how new pages are added without touching existing ones.
 */
class InventoryPage extends BasePage {
  private get searchInput() {
    return $(selectors.inventory.searchInput);
  }

  /** Assert the Inventory screen is displayed via its search field. */
  async verifyLoaded(): Promise<void> {
    await expect(this.searchInput).toBeDisplayed({
      message: 'Inventory search field should be visible on the Inventory screen.',
    });
  }
}

export default new InventoryPage();
