import { $ } from '@wdio/globals';
import { BasePage } from './BasePage';
import { selectors } from '../constants/selectors';
import { TIMEOUTS } from '../constants/timeouts';
import { hideKeyboardIfVisible } from '../helpers/gestures';

/**
 * Page object for the Login screen.
 *
 * Elements are exposed as getters that reference the centralized selectors, so
 * the locator strings live in exactly one place (constants/selectors.ts).
 */
class LoginPage extends BasePage {
  private get heading() {
    return $(selectors.login.heading);
  }

  private get usernameInput() {
    return $(selectors.login.emailInput);
  }

  private get passwordInput() {
    return $(selectors.login.passwordInput);
  }

  private get loginButton() {
    return $(selectors.login.submitButton);
  }

  /**
   * Ensure we are on the Login screen. This app launches directly to Login, so
   * "navigate if necessary" reduces to waiting out the splash and confirming the
   * form is present — no in-app navigation is required. The long timeout absorbs
   * cold-start / WebDriverAgent boot time (better than a fixed `pause`).
   */
  async open(): Promise<void> {
    await this.waitForVisible(this.heading, 'Login screen heading', TIMEOUTS.long);
  }

  async enterUsername(username: string): Promise<void> {
    await this.type(this.usernameInput, username, 'Email input');
  }

  async enterPassword(password: string): Promise<void> {
    await this.type(this.passwordInput, password, 'Password input');
  }

  async tapLogin(): Promise<void> {
    await this.tap(this.loginButton, 'Login button');
  }

  /** Full login flow: enter credentials, dismiss the keyboard, submit. */
  async login(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
    await hideKeyboardIfVisible();
    await this.tapLogin();
  }
}

export default new LoginPage();
