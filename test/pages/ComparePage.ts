import { $, expect } from '@wdio/globals';
import { BasePage } from './BasePage';
import { selectors } from '../constants/selectors';
import { TIMEOUTS } from '../constants/timeouts';

/**
 * Page object for the Compare screen (opened from the Inventory selection bar's
 * "View Compare" button).
 *
 * Models the four comparison tabs, the "highlight differences" switch, the footer
 * actions (share / PDF / book), and "Clear All". Migrated from the legacy
 * `inventory_flow.js`.
 */
class ComparePage extends BasePage {
  // --- Tabs ---
  private get specsTab() {
    return $(selectors.compare.tabSpecs);
  }

  private get visualsTab() {
    return $(selectors.compare.tabVisuals);
  }

  private get differencesTab() {
    return $(selectors.compare.tabDifferences);
  }

  private get insightsTab() {
    return $(selectors.compare.tabInsights);
  }

  // --- Controls ---
  private get highlightDiffsToggle() {
    return $(selectors.compare.toggleDiffs);
  }

  private get shareButton() {
    return $(selectors.compare.footerShare);
  }

  private get pdfButton() {
    return $(selectors.compare.footerPrint);
  }

  private get bookTestDriveButton() {
    return $(selectors.compare.footerBook);
  }

  private get clearAllButton() {
    return $(selectors.compare.clearAll);
  }

  private get shareCloseButton() {
    return $(selectors.compare.shareClose);
  }

  // --- State ---
  /** Wait until the Compare screen has rendered (Specs is the default tab). */
  async waitUntilLoaded(): Promise<void> {
    await this.waitForVisible(this.specsTab, 'Compare "Specs" tab', TIMEOUTS.long);
  }

  /** Non-throwing check that the Compare screen is showing. */
  async isDisplayed(options?: { timeout?: number }): Promise<boolean> {
    return this.isVisible(this.specsTab, options?.timeout);
  }

  // --- Assertions ---
  /** Assert the Compare screen is open with its tabs and primary action. */
  async verifyLoaded(): Promise<void> {
    await this.waitUntilLoaded();

    await expect(this.specsTab).toBeDisplayed({
      message: 'The Compare screen should show the "Specs" tab.',
    });
    await expect(this.visualsTab).toBeDisplayed({
      message: 'The Compare screen should show the "Visuals" tab.',
    });
    await expect(this.differencesTab).toBeDisplayed({
      message: 'The Compare screen should show the "Differences" tab.',
    });
    await expect(this.insightsTab).toBeDisplayed({
      message: 'The Compare screen should show the "AI Insights" tab.',
    });
    await expect(this.bookTestDriveButton).toBeDisplayed({
      message: 'The Compare screen should show the "Book Test Drive" action.',
    });
  }

  // --- Actions: tabs ---
  async openSpecsTab(): Promise<void> {
    await this.tap(this.specsTab, 'Compare "Specs" tab');
  }

  async openVisualsTab(): Promise<void> {
    await this.tap(this.visualsTab, 'Compare "Visuals" tab');
  }

  async openDifferencesTab(): Promise<void> {
    await this.tap(this.differencesTab, 'Compare "Differences" tab');
  }

  async openInsightsTab(): Promise<void> {
    await this.tap(this.insightsTab, 'Compare "AI Insights" tab');
  }

  // --- Actions: controls ---
  /** Toggle the "Highlight unique differences only" switch. */
  async toggleHighlightDifferences(): Promise<void> {
    await this.tap(this.highlightDiffsToggle, 'Highlight-differences toggle');
  }

  /**
   * Open the share sheet, then dismiss it via the app's overlay close control.
   * The share sheet itself is an OS surface whose contents vary by device, so we
   * only confirm the app can present and dismiss it (mirrors VehicleDetailsPage).
   */
  async shareAndDismiss(): Promise<void> {
    await this.tap(this.shareButton, 'Compare share button');
    await this.tap(this.shareCloseButton, 'Share overlay close button');
  }

  /**
   * Tap "PDF" to export the comparison. This hands off to the OS PDF viewer,
   * whose controls (e.g. "Open PDF") are device/OS-specific — the caller owns
   * anything beyond this in-app tap.
   */
  async exportToPdf(): Promise<void> {
    await this.tap(this.pdfButton, 'Compare PDF (export) button');
  }

  /**
   * Tap "Book Test Drive". This opens a booking confirmation whose controls are
   * app/data-specific — the caller owns confirming beyond this in-app tap.
   */
  async bookTestDrive(): Promise<void> {
    await this.tap(this.bookTestDriveButton, 'Book Test Drive button');
  }

  // --- Actions: teardown ---
  /** Empty the whole comparison via the header "Clear All". */
  async clearAll(): Promise<void> {
    await this.tap(this.clearAllButton, 'Clear All button');
  }
}

export default new ComparePage();
