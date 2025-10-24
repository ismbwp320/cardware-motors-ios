
import { SELECTORS } from '../../constants/constants.js';
import { waitForElementToDisappear, clickVisibleElementandCheck, checkIfLoggedIn, logoutUser } from '../../helpers/helper.js';


/**
 * 🧪 Test Suite: iOS App Launch & Pre-Login Flow
 * ------------------------------------------------
 * ✅ Purpose:
 * Verifies that the iOS app:
 *  - Launches successfully
 *  - Handles splash/loading screens properly
 *  - Check basic pre-login navigation
 *
 *  🏷️ Tags: @tags @Smoke @Regression
 */




describe('App Launch & Pre-Login Flow Verification', () => {
  before(async () => {
    console.log('\n🚀 Starting Pre-Login Flow Test Suite...');
  });

  /**
   * @Smoke 
   * @testID APP-001
   * @description Verify that the splash screen disappears after app launch.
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
   * @testID APP-002
   * @description Verify that the loading content screen disappears after initial app setup.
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
   * @testID APP-003
   * @description Verify that the "Loading Channel Data" screen disappears.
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
   * @testID APP-004
   * @description Verify that if the user is already logged in, they are logged out first.
   */
  
  it('should log out the user if already logged in @Regression', async () => {
    await driver.pause(3000);

    const isLoggedIn = await checkIfLoggedIn();

    if (isLoggedIn) {
      console.log('🔹 User is logged in. Logging out...');
      await logoutUser();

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
   * @testID APP-005
   * @description Verify sidebar opens when clicking the Menu icon.
   */
  it('should open the sidebar by clicking on the "Menu" icon @Smoke', async () => {
    
    await clickVisibleElementandCheck(
      SELECTORS.MENU_ICON,
      'Menu Icon'
    );

  });

  /**
   * @Smoke
   * @testID APP-006
   * @description Verify user can navigate to the Login screen from sidebar.
   */
  it('should navigate to the Login screen by clicking on the "Login" link @Smoke', async () => {

    await clickVisibleElementandCheck(
      SELECTORS.LOGIN_LINK,
      'Login Link'
    );
  });

  /**
   * @Regression
   * @testID APP-007
   * @description Verify user can navigate to Forgot Password screen.
   */
  it('should navigate to the Forgot Password screen by clicking on the "Forgot Password" link @Regression', async () => {

    await clickVisibleElementandCheck(
      SELECTORS.FORGOT_PASSWORD_LINK,
      'Forgot Password Link'
    );

  });

  /**
   * @Regression
   * @testID APP-008
   * @description Verify user can navigate back to the Sign In screen.
   */
  it('should navigate back to the Sign In screen by clicking on the "Sign In" link @Regression', async () => {
    
    await clickVisibleElementandCheck(
      SELECTORS.SIGN_IN_LINK,
      'Sign In Link'
      );
      
  });

  /**
   * @Regression
   * @testID APP-009
   * @description Verify user can close the Sign In screen and return to home.
   */
  it('should close the Sign In screen by clicking on the "Close" icon @Regression', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.SIGN_IN_CLOSE_ICON,
      'Close Icon'
    );
  });

  /**
   * @Regression
   * @testID APP-010
   * @description Verify sidebar can be reopened from home screen.
   */
  it('should reopen the sidebar by clicking on the "Menu" icon @Regression', async () => {
   
    await clickVisibleElementandCheck(
      SELECTORS.MENU_ICON,
      'Menu Icon'
    );

  });

  /**
   * @Regression
   * @testID APP-011
   * @description Verify user can navigate to home via the Get Started button.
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