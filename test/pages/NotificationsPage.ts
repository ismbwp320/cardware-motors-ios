import { $, expect } from '@wdio/globals';
import { BasePage } from './BasePage';
import { selectors } from '../constants/selectors';
import { TIMEOUTS } from '../constants/timeouts';

/**
 * Page object for the Notifications screen.
 *
 * Reached from Home via the "Notifications" quick action (or the drawer). Models
 * the list, a single notification's detail view, and the back navigation between
 * them — one migrated concern from the legacy `home_flow.js`.
 */
class NotificationsPage extends BasePage {
  // --- Elements ---
  /** Screen title in the header (auto-generated label carries a trailing comma). */
  private get header() {
    return $(selectors.tabBar.notificationsHeader);
  }

  /** First notification in the list — a stable seed item present in every build. */
  private get firstItem() {
    return $(selectors.notifications.firstItem);
  }

  /** Back control shown on a single notification's detail view. */
  private get detailBackButton() {
    return $(selectors.notifications.detailBackButton);
  }

  /** Back-to-Home control (the tab bar's back affordance). */
  private get backButton() {
    return $(selectors.tabBar.backButton);
  }

  // --- State ---
  /** Wait until the Notifications list has rendered. */
  async waitUntilLoaded(): Promise<void> {
    await this.waitForVisible(this.header, 'Notifications header', TIMEOUTS.long);
  }

  /** Non-throwing check that the Notifications screen is showing. */
  async isDisplayed(options?: { timeout?: number }): Promise<boolean> {
    return this.isVisible(this.header, options?.timeout);
  }

  // --- Assertions ---
  /** Assert the Notifications list is open and populated. */
  async verifyLoaded(): Promise<void> {
    await this.waitUntilLoaded();

    await expect(this.header).toBeDisplayed({
      message: 'The Notifications screen header should be visible.',
    });
    await expect(this.firstItem).toBeDisplayed({
      message: 'The notifications list should show at least one notification.',
    });
  }

  // --- Actions ---
  /** Open the first notification and assert its detail view opened. */
  async openFirstNotification(): Promise<void> {
    await this.tap(this.firstItem, 'First notification');
    await expect(this.detailBackButton).toBeDisplayed({
      message: 'Opening a notification should show its detail view (with a back control).',
    });
  }

  /** Return from a notification's detail view to the list. */
  async closeDetail(): Promise<void> {
    await this.tap(this.detailBackButton, 'Notification detail back button');
  }

  /** Leave the Notifications screen and return to Home. */
  async goBack(): Promise<void> {
    await this.tap(this.backButton, 'Back to Home');
  }
}

export default new NotificationsPage();
