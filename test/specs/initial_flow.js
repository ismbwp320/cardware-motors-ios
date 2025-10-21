
import { SELECTORS } from '../../constants/constants.js';
import { waitForElementToDisappear, clickVisibleElementandCheck, checkIfLoggedIn, logoutUser } from '../../helpers/helper.js';

/**
 * Utility logger for consistent step-level messages.
 * Adds structured and colored console logs.
 *
 * Example:
 *   logStep('Waiting for splash screen to disappear');
 */
function logStep(message) {
  console.log(`🪜 Step: ${message}`);
}

describe('App Launch & Pre-Login Flow Verification', () => {
  before(async () => {
    console.log('\n🚀 Starting Pre-Login Flow Test Suite...');
  });

  /**
   * @Smoke
   * Verify that the splash screen disappears after app launch.
   */
  it('should wait for the splash screen to disappear @Smoke', async () => {

    await waitForElementToDisappear(
      SELECTORS.SPLASH_SCREEN,
      10000, 
      'Splash Screen'
    );

  });

  /**
   * @Smoke
   * Verify that the loading content screen disappears after initial app setup.
   */
  it('should wait for the "Loading Content" screen to disappear @Smoke', async () => {

    await waitForElementToDisappear(
      SELECTORS.LOADING_CONTENT,
      12000, 
      'Loading Content'
    );

  });

  /**
   * @Smoke
   * Verify that the "Loading Channel Data" screen disappears.
   */
  it('should wait for the "Loading Channel Data" screen to disappear @Smoke', async () => {

    await waitForElementToDisappear(
      SELECTORS.LOADING_CHANNEL_DATA,
      8000,
      'Loading Channel Data'
    );
    
  });

  /**
   * @Regression
   * Verify that if the user is already logged in, they are logged out first.
   */
  it('should log out the user if already logged in @Regression', async () => {
    logStep('Checking if user is already logged in');
    await driver.pause(3000);

    const isLoggedIn = await checkIfLoggedIn();

    if (isLoggedIn) {
      console.log('🔹 User is logged in. Logging out...');
      await logoutUser();

      logStep('Waiting for app to return to pre-login state');
      await waitForElementToDisappear(
        SELECTORS.SPLASH_SCREEN,
        10000,
        'Splash Screen'
      );

      await waitForElementToDisappear(
        SELECTORS.LOADING_CONTENT,
        12000,
        'Loading Content'
      );

      await waitForElementToDisappear(
        SELECTORS.LOADING_CHANNEL_DATA,
        8000,
        'Loading Channel Data'
      );
    } else {
      console.log('✅ User is already logged out.');
    }
  });

  /**
   * @Smoke
   * Verify sidebar opens when clicking the Menu icon.
   */
  it('should open the sidebar by clicking on the "Menu" icon @Smoke', async () => {
    
    await clickVisibleElementandCheck(
      SELECTORS.MENU_ICON,
      'Menu Icon'
    );

  });

  /**
   * @Smoke
   * Verify user can navigate to the Login screen from sidebar.
   */
  it('should navigate to the Login screen by clicking on the "Login" link @Smoke', async () => {

    await clickVisibleElementandCheck(
      SELECTORS.LOGIN_LINK,
      'Login Link'
    );
  });

  /**
   * @Regression
   * Verify user can navigate to Forgot Password screen.
   */
  it('should navigate to the Forgot Password screen by clicking on the "Forgot Password" link @Regression', async () => {

    await clickVisibleElementandCheck(
      SELECTORS.FORGOT_PASSWORD_LINK,
      'Forgot Password Link'
    );

  });

  /**
   * @Regression
   * Verify user can navigate back to the Sign In screen.
   */
  it('should navigate back to the Sign In screen by clicking on the "Sign In" link @Regression', async () => {
    
    await clickVisibleElementandCheck(
      SELECTORS.SIGN_IN_LINK,
      'Sign In Link'
      );
      
  });

  /**
   * @Regression
   * Verify user can close the Sign In screen and return to home.
   */
  it('should close the Sign In screen by clicking on the "Close" icon @Regression', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.SIGN_IN_CLOSE_ICON,
      'Close Icon'
    );
  });

  /**
   * @Regression
   * Verify sidebar can be reopened from home screen.
   */
  it('should reopen the sidebar by clicking on the "Menu" icon @Regression', async () => {
   
    await clickVisibleElementandCheck(
      SELECTORS.MENU_ICON,
      'Menu Icon'
    );

  });

  /**
   * @Regression
   * Verify user can navigate to home via the Get Started button.
   */
  it('should navigate to the Home screen by clicking on the "Get Started" button @Regression', async () => {
    
    await clickVisibleElementandCheck(
      SELECTORS.GET_STARTED_BUTTON,
      'Get Started Button'
    );
    
  });

  after(async () => {
    console.log('🧹 Completed Pre-Login Flow Test Suite.\n');
    await driver.pause(500); // Optional cleanup pause
  });
});