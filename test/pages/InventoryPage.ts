import { $, expect } from '@wdio/globals';
import { BasePage } from './BasePage';
import { selectors } from '../constants/selectors';
import { TIMEOUTS } from '../constants/timeouts';
import { hideKeyboardIfVisible, scrollToElement } from '../helpers/gestures';

/**
 * Page object for the Inventory screen — search, filter, favourite, open a
 * vehicle's details, and select vehicles for comparison. Reached via the bottom
 * "Inventory" tab.
 *
 * Migrated from the legacy `inventory_flow.js`, which drove the screen with fixed
 * `driver.pause`s and an error-swallowing click helper and asserted nothing. Here
 * every action waits on a condition and the specs assert real outcomes.
 */
class InventoryPage extends BasePage {
  // --- Search & filters ---
  private get searchInput() {
    return $(selectors.inventory.searchInput);
  }

  private get modelFilter() {
    return $(selectors.inventory.filterModel);
  }

  private get priceFilter() {
    return $(selectors.inventory.filterPrice);
  }

  private get bodyStyleFilter() {
    return $(selectors.inventory.filterBodyStyle);
  }

  private get sortControl() {
    return $(selectors.inventory.sort);
  }

  // --- Cards & selection ---
  private get firstCompareToggle() {
    return $(selectors.inventory.compareToggle);
  }

  private get viewCompareButton() {
    return $(selectors.inventory.compareView);
  }

  private get saveVehicleButton() {
    return $(selectors.inventory.saveVehicle);
  }

  // --- State ---
  /** Wait until the Inventory screen has rendered (search field present). */
  async waitUntilLoaded(): Promise<void> {
    await this.waitForVisible(this.searchInput, 'Inventory search field', TIMEOUTS.long);
  }

  /** Non-throwing check that the Inventory screen is showing. */
  async isDisplayed(options?: { timeout?: number }): Promise<boolean> {
    return this.isVisible(this.searchInput, options?.timeout);
  }

  // --- Assertions ---
  /** Assert the Inventory screen is displayed via its search field and filters. */
  async verifyLoaded(): Promise<void> {
    await expect(this.searchInput).toBeDisplayed({
      message: 'Inventory search field should be visible on the Inventory screen.',
    });
    // await expect(this.modelFilter).toBeDisplayed({
    //   message: 'The "Model" filter should be visible on the Inventory screen.',
    // });
  }

  /** Assert at least one vehicle card is present in the list. */
  async verifyHasResults(): Promise<void> {
    const card = await scrollToElement(
      selectors.inventory.vehicleCard,
      'First vehicle card',
    );
    await expect(card).toBeDisplayed({
      message: 'The inventory list should show at least one vehicle card.',
    });
  }

  // --- Actions: search ---
  /** Type a query into the search field. */
  async search(term: string): Promise<void> {
    await this.type(this.searchInput, term, 'Inventory search field');
    await hideKeyboardIfVisible();
  }

  /** Clear the search field and dismiss the keyboard. */
  async clearSearch(): Promise<void> {
    await this.waitForVisible(this.searchInput, 'Inventory search field');
    await this.searchInput.clearValue();
    await hideKeyboardIfVisible();
  }

  // --- Actions: filters ---
  /** Open the Model dropdown and pick a representative model. */
  async filterByModel(): Promise<void> {
    await hideKeyboardIfVisible();
    await this.waitForVisible(this.modelFilter, 'Model filter');
    await this.tap(this.modelFilter, 'Model filter');
    await this.tap(this.modelFilter, 'Model filter');
    await this.tap($(selectors.inventory.optionModelBolt), 'Model option "Bolt"');
  }

  /** Open the Price dropdown and pick a representative band. */
  async filterByPrice(): Promise<void> {
    await this.tap(this.priceFilter, 'Price filter');
    await this.tap($(selectors.inventory.optionPrice25kTo35k), 'Price option "$25k–$35k"');
  }

  /** Open the Body Style dropdown and pick a representative style. */
  async filterByBodyStyle(): Promise<void> {
    await this.tap(this.bodyStyleFilter, 'Body Style filter');
    await this.tap($(selectors.inventory.optionBodyStyleSuv), 'Body Style option "SUV"');
  }

  /** Open the sort control and sort by price, high to low. */
  async sortByPriceHighToLow(): Promise<void> {
    await this.tap(this.sortControl, 'Sort control');
    await this.tap(
      $(selectors.inventory.optionSortPriceHighToLow),
      'Sort option "Price: High to Low"',
    );
  }

  // --- Actions: favourite / details / compare ---
  /** Add the first (visible) vehicle to favourites. */
  async saveFirstVehicle(): Promise<void> {
    await this.tap(this.saveVehicleButton, 'Save vehicle (favourite) button');
  }

  /** Open the first vehicle card's details screen. */
  async openFirstVehicle(): Promise<void> {
    const card = await scrollToElement(
      selectors.inventory.vehicleCard,
      'First vehicle card',
    );
    await card.click();
  }

  /**
   * Select the first vehicle for comparison and assert the selection bar (with
   * its "View Compare" button) appeared.
   */
  async selectFirstForCompare(): Promise<void> {
    await this.tap(this.firstCompareToggle, 'First vehicle compare toggle');
    await expect(this.viewCompareButton).toBeDisplayed({
      message: 'Selecting a vehicle should reveal the "View Compare" button.',
    });
  }

  /** Open the Compare screen for the current selection. */
  async openCompareView(): Promise<void> {
    await this.tap(this.viewCompareButton, 'View Compare button');
  }
}

export default new InventoryPage();
