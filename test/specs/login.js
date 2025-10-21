import { SELECTORS, CONSTANTS } from '../../constants/constants.js';
import {
  waitForElementToDisappear,
  clickVisibleElementandCheck,
  enterText,
} from '../../helpers/helper.js';


/**
 * 🧪 Test Suite: iOS App Launch & User Login Flow
 * ------------------------------------------------
 * ✅ Purpose:
 * Verifies that the iOS app:
 *  - Launches successfully
 *  - Handles splash/loading screens properly
 *  - Allows valid user login
 *
 * 🧱 Category Breakdown:
 *  - @Smoke: Basic sanity checks (app launch, splash screen)
 *  - @Regression: Full login and data-loading validation
 */

describe('iOS App Launch & User Login Flow', () => {
  before(async () => {
    console.log('🚀 Launching the iOS app and preparing for user login...');
  });

 
  /**
   * @Regression
   * Verify sidebar opens when clicking the Menu icon.
   */
  it('should open the sidebar by clicking on the "Menu" icon @Regression', async () => {
    
    await clickVisibleElementandCheck(
      SELECTORS.MENU_ICON,
      'Menu Icon'
    );

  });

  /**
   * @Regression
   * Verify user can navigate to the Login screen from sidebar.
   */
  it('should navigate to the Login screen by clicking on the "Login" link @Regression', async () => {

    await clickVisibleElementandCheck(
      SELECTORS.LOGIN_LINK,
      'Login Link'
    );
  });

 
  /**
   * @Smoke
   * @TestID: APP-LOGIN-001
   * ✅ Validates that a user can log in using valid credentials.
   */
  it('should log in the user by entering valid email and password @Smoke', async () => {
    // Wait for the login screen to be ready
    await driver.pause(3000);

    // Enter email
    await enterText(
      SELECTORS.LOGIN_EMAIL_INPUT,
      CONSTANTS.LOGIN_EMAIL,
      'Email Input Field'
    );

    // Enter password
    await enterText(
      SELECTORS.LOGIN_PASSWORD_INPUT,
      CONSTANTS.LOGIN_PASSWORD,
      'Password Input Field'
    );

    // Tap the "Sign In" button (double-tap in case of lag)
    await clickVisibleElementandCheck(
      SELECTORS.SIGN_IN_BUTTON,
      'Sign In Button'
    );
    await clickVisibleElementandCheck(
      SELECTORS.SIGN_IN_BUTTON,
      'Sign In Button'
    );

    await driver.pause(8000);
  });

  /**
   * @Smoke
   * @TestID: APP-SPLASH-002
   * ✅ Ensures the splash screen disappears after launch.
   */
  it('should wait until the splash screen disappears after launch @Smoke', async () => {
    await waitForElementToDisappear(
      SELECTORS.SPLASH_SCREEN,
      5000,
      'Splash Screen'
    );
  });

  /**
   * @Smoke
   * @TestID: APP-LOADING-003
   * ✅ Verifies that "Loading Content" disappears after initialization.
   */
  it('should wait until the "Loading Content" message disappears @Smoke', async () => {
    await waitForElementToDisappear(
      SELECTORS.LOADING_CONTENT,
      7000,
      '"Loading Content" Screen'
    );
  });

  /**
   * @Smoke
   * @TestID: APP-CHANNEL-004
   * ✅ Verifies that "Loading Channel Data" screen disappears properly.
   */
  it('should wait until the "Loading Channel Data" screen disappears @Smoke', async () => {
    await waitForElementToDisappear(
      SELECTORS.LOADING_CHANNEL_DATA,
      8000,
      '"Loading Channel Data" Screen'
    );
  });

  after(async () => {
    console.log('🧹 Completed iOS App Launch & Login Test Suite');
    await driver.pause(500);
  });
});