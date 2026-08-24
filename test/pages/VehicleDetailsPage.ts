import { $, expect } from '@wdio/globals';
import { BasePage } from './BasePage';
import { selectors } from '../constants/selectors';
import { TIMEOUTS } from '../constants/timeouts';
import { scrollToElement } from 'test/helpers/gestures';

/**
 * Page object for the Vehicle Details screen.
 *
 * Reached from Home by opening a Featured Inventory card. Models the header
 * actions (share) and the in-page tabs (Details / Ask), migrated from the legacy
 * `home_flow.js`.
 */
class VehicleDetailsPage extends BasePage {
  // --- Elements ---
  private get shareButton() {
    return $(selectors.vehicleDetails.shareButton);
  }

  /** Overlay close control — dismisses the OS share sheet's app overlay. */
  private get closeButton() {
    return $(selectors.vehicleDetails.closeButton);
  }

  private get snapshotTab() {
    return $(selectors.vehicleDetails.snapshotTab);
  }

  private get detailsTab() {
    return $(selectors.vehicleDetails.detailsTab);
  }

  private get askTab() {
    return $(selectors.vehicleDetails.askTab);
  }

  

  /** Back-to-Home control (the tab bar's back affordance). */
  private get backButton() {
    return $(selectors.tabBar.backButton);
  }

  // --- State ---
  /** Wait until the Vehicle Details screen has rendered. */
  async waitUntilLoaded(): Promise<void> {
    await this.waitForVisible(this.detailsTab, 'Vehicle details tab', TIMEOUTS.long);
  }

  /** Non-throwing check that the Vehicle Details screen is showing. */
  async isDisplayed(options?: { timeout?: number }): Promise<boolean> {
    return this.isVisible(this.detailsTab, options?.timeout);
  }

  // --- Assertions ---
  /** Assert the Vehicle Details screen is open with its core controls. */
  async verifyLoaded(): Promise<void> {
    await this.waitUntilLoaded();

    await expect(this.snapshotTab).toBeDisplayed({
      message: 'The Vehicle Details screen should show the "Snapshot" tab.',
    });
    await expect(this.detailsTab).toBeDisplayed({
      message: 'The Vehicle Details screen should show the "Details" tab.',
    });
    await expect(this.askTab).toBeDisplayed({
      message: 'The Vehicle Details screen should show the "Ask" tab.',
    });
  }
 
  // --- Actions ---
  /** Switch to the "Details" tab. */
  async openDetailsTab(): Promise<void> {
    await this.tap(this.detailsTab, 'Vehicle "Details" tab');
  }

  /** Switch to the "Ask" tab. */
  async openAskTab(): Promise<void> {
    await this.tap(this.askTab, 'Vehicle "Ask" tab');
  }


  /** Scroll to the Share button. */
  async isVisibleShareButton(): Promise<void> {
    const shareWithCustomerButton = await scrollToElement(
      selectors.vehicleDetails.shareButton,
      'Share button',
    );

    await expect(shareWithCustomerButton).toBeDisplayed({
      message: 'The Vehicle Details screen should show the "Share" button.',
    });
  }

  /**
   * Open the share sheet, then dismiss it.
   *
   * The share sheet is an OS-level surface whose contents vary by device and iOS
   * version, so we deliberately assert nothing about its rows — we only confirm
   * the app can present and dismiss it via its own overlay close control.
   */
  async shareAndDismiss(): Promise<void> {
    
    await this.tap(this.shareButton, 'Vehicle share button');
    await this.tap(this.closeButton, 'Share overlay close button');
  }

  /** Leave the Vehicle Details screen and return to Home. */
  async goBack(): Promise<void> {
    await this.tap(this.backButton, 'Back to Home');
  }
}

export default new VehicleDetailsPage();
