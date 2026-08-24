import { $, expect } from '@wdio/globals';
import { BasePage } from './BasePage';
import { selectors } from '../constants/selectors';
import { TIMEOUTS } from '../constants/timeouts';
import { hideKeyboardIfVisible, scrollToElement } from '../helpers/gestures';

/**
 * Page object for the Recalls screen — a VIN-based safety-recall lookup.
 *
 * Reached from Home via the "Recalls" quick action (or the drawer). Models the
 * VIN input, the lookup submission, and the result assertion, migrated from the
 * legacy `home_flow.js`.
 */
class RecallsPage extends BasePage {
  // --- Elements ---
  private get vinInput() {
    return $(selectors.recalls.vinInput);
  }

  private get submitButton() {
    return $(selectors.recalls.submitButton);
  }

  /** Back-to-Home control (the tab bar's back affordance). */
  private get backButton() {
    return $(selectors.tabBar.backButton);
  }

  // --- State ---
  /** Wait until the Recalls lookup form has rendered. */
  async waitUntilLoaded(): Promise<void> {
    await this.waitForVisible(this.vinInput, 'Recall VIN input', TIMEOUTS.long);
  }

  /** Non-throwing check that the Recalls screen is showing. */
  async isDisplayed(options?: { timeout?: number }): Promise<boolean> {
    return this.isVisible(this.vinInput, options?.timeout);
  }

  // --- Assertions ---
  /** Assert the Recalls lookup form is present and usable. */
  async verifyLoaded(): Promise<void> {
    await this.waitUntilLoaded();

    await expect(this.vinInput).toBeDisplayed({
      message: 'The Recalls screen should show the VIN input.',
    });
    await expect(this.submitButton).toBeDisplayed({
      message: 'The Recalls screen should show the lookup (submit) button.',
    });
  }

  /**
   * Assert the lookup surfaced an open recall. The "Free fix" tag only appears
   * for a VIN with an outstanding recall, so it's a reliable success marker.
   */
  async verifyRecallFound(): Promise<void> {
    const freeFix = await scrollToElement(
      selectors.recalls.resultFreeFix,
      'Recall result "Free fix" tag',
    );
    await expect(freeFix).toBeDisplayed({
      message: 'A VIN with an open recall should show the "Free fix" result tag.',
    });
  }

  // --- Actions ---
  /** Enter a VIN and submit the recall lookup. */
  async lookUpVin(vin: string): Promise<void> {
    await this.type(this.vinInput, vin, 'Recall VIN input');
    // The keyboard can cover the submit button on smaller devices.
    await hideKeyboardIfVisible();
    await this.tap(this.submitButton, 'Recall lookup button');
  }

  /** Leave the Recalls screen and return to Home. */
  async goBack(): Promise<void> {
    await this.tap(this.backButton, 'Back to Home');
  }
}

export default new RecallsPage();
