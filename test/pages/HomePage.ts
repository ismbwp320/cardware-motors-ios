import { $, expect } from '@wdio/globals';
import { BasePage } from './BasePage';
import { selectors } from '../constants/selectors';
import { TIMEOUTS } from '../constants/timeouts';

/**
 * Page object for the Home screen (the post-login landing screen).
 */
class HomePage extends BasePage {
  private get heroGreeting() {
    return $(selectors.home.heroGreeting);
  }

  private get quickActionsTitle() {
    return $(selectors.home.quickActionsTitle);
  }

  /** Wait until the Home screen has finished loading after login. */
  async waitUntilLoaded(): Promise<void> {
    await this.waitForVisible(this.heroGreeting, 'Home hero greeting', TIMEOUTS.long);
  }

  /** Non-throwing check that the Home screen is showing. */
  async isDisplayed(): Promise<boolean> {
    return this.isVisible(this.heroGreeting);
  }

  /**
   * Assert we successfully reached the Home screen. Verifies two independent,
   * reliable Home elements so a partial/blank render still fails clearly.
   */
  async verifyHomeScreen(): Promise<void> {
    await this.waitUntilLoaded();

    await expect(this.heroGreeting).toBeDisplayed({
      message: 'Home hero greeting should be visible after a successful login.',
    });
    await expect(this.quickActionsTitle).toBeDisplayed({
      message: 'Home "Quick Actions" section should be visible on the Home screen.',
    });
  }
}

export default new HomePage();
