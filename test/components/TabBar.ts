import { $, expect } from '@wdio/globals';
import { BasePage } from '../pages/BasePage';
import { selectors } from '../constants/selectors';

/**
 * Shared UI component: the bottom tab bar, present on every post-login screen.
 *
 * Components are page-object-like classes for UI that is reused across many
 * screens. Putting tab navigation here means no flow has to re-declare it.
 */
class TabBar extends BasePage {
  private get homeTab() {
    return $(selectors.tabBar.home);
  }

  private get inventoryTab() {
    return $(selectors.tabBar.inventory);
  }

  private get aiSearchTab() {
    return $(selectors.tabBar.aiSearch);
  }

  async openHome(): Promise<void> {
    await this.tap(this.homeTab, 'Home tab');
  }

  async openInventory(): Promise<void> {
    await this.tap(this.inventoryTab, 'Inventory tab');
  }

  async openAiSearch(): Promise<void> {
    await this.tap(this.aiSearchTab, 'AI Search tab');
  }

  /** Assert the bottom tab bar shows its three tabs. */
  async verifyDisplayed(): Promise<void> {
    await expect(this.homeTab).toBeDisplayed({
      message: 'The "Home" tab should be visible in the bottom tab bar.',
    });
    await expect(this.inventoryTab).toBeDisplayed({
      message: 'The "Inventory" tab should be visible in the bottom tab bar.',
    });
    await expect(this.aiSearchTab).toBeDisplayed({
      message: 'The "AI Search" tab should be visible in the bottom tab bar.',
    });
  }
}

export default new TabBar();
