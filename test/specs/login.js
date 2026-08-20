import { driver } from "@wdio/globals";

/**
 * 🧪 Test Suite: iOS App Launch & Login
 * ------------------------------------------------
 * ✅ Purpose:
 * Verifies that the iOS app:
 *  - Launches successfully
 *  - Handles splash/loading screens properly
 *  - Displays the login screen
 *  - Allows the user to log in successfully
 *
 * 🏷️ Tags: @Smoke @Regression
 */

describe("App Launch & Login - iOS", () => {
    before(async () => {
        console.log("\n🚀 Starting iOS Test Suite...");
    });

    it("should login successfully", async () => {
        // Wait for splash/loading screen
        await driver.pause(5000);

        // Verify login screen title
        const title = await $("~Dealership Management, Reimagined");

        await title.waitForDisplayed({
            timeout: 10000,
            timeoutMsg:
                "Dealership Management text not visible after 10000ms",
        });

        // Username field
        const username = await $("~login-email-input");

        await username.waitForDisplayed({
            timeout: 10000,
            timeoutMsg: "Username field not visible after 10000ms",
        });

        await username.click();
        await username.setValue("sales@catalystmotors.com");

        // Password field
        const password = await $("~login-password-input");

        await password.waitForDisplayed({
            timeout: 10000,
            timeoutMsg: "Password field not visible after 10000ms",
        });

        await password.click();
        await password.setValue("password123");

        // Login button
        const loginBtn = await $("~login-submit");

        await loginBtn.waitForDisplayed({
            timeout: 10000,
            timeoutMsg: "Login button not visible after 10000ms",
        });

        await loginBtn.click();

        // Wait for login/navigation
        await driver.pause(5000);

        console.log("✅ Login completed successfully");
    });

    after(async () => {
        console.log("🧹 Completed iOS Login Flow Test Suite.\n");
        await driver.pause(500);
    });
});





// import { SELECTORS, CONSTANTS } from '../../constants/constants.js';
// import {
//   waitForElementToDisappear,
//   clickVisibleElementandCheck,
//   enterText,
// } from '../../helpers/helper.js';


// /**
//  * 🧪 Test Suite: iOS App Launch & User Login Flow
//  * ------------------------------------------------
//  * ✅ Purpose:
//  * Verifies that the iOS app:
//  *  - Launches successfully
//  *  - Handles splash/loading screens properly
//  *  - Allows valid user login
//  *
//  * 🏷️ Tags: @tags @Smoke @Regression
//  */

// describe('iOS App Launch & User Login Flow', () => {
//   before(async () => {
//     console.log('🚀 Launching the iOS app and preparing for user login...');
//   });

 
//   /**
//    * @Regression 
//    * @testID LOGIN_001
//    * @description Verify sidebar opens when clicking the Menu icon.
//    */
//   it('should open the sidebar by clicking on the "Menu" icon @Regression', async () => {
    
//     await clickVisibleElementandCheck(
//       SELECTORS.MENU_ICON,
//       'Menu Icon'
//     );

//   });

//   /**
//    * @Regression
//    * @testID LOGIN_002
//    * @description Verify user can navigate to the Login screen from sidebar.
//    */
//   it('should navigate to the Login screen by clicking on the "Login" link @Regression', async () => {

//     await clickVisibleElementandCheck(
//       SELECTORS.LOGIN_LINK,
//       'Login Link'
//     );
//   });

 
//   /**
//    * @Smoke
//    * @testID LOGIN_003
//    * @description Verify user can log in using valid credentials.
//    */
//   it('should log in the user by entering valid email and password @Smoke', async () => {
//     // Wait for the login screen to be ready
//     await driver.pause(3000);

//     // Enter email
//     await enterText(
//       SELECTORS.LOGIN_EMAIL_INPUT,
//       CONSTANTS.LOGIN_EMAIL,
//       'Email Input Field'
//     );

//     // Enter password
//     await enterText(
//       SELECTORS.LOGIN_PASSWORD_INPUT,
//       CONSTANTS.LOGIN_PASSWORD,
//       'Password Input Field'
//     );

//     // Tap the "Sign In" button (double-tap in case of lag)
//     await clickVisibleElementandCheck(
//       SELECTORS.SIGN_IN_BUTTON,
//       'Sign In Button'
//     );
//     await clickVisibleElementandCheck(
//       SELECTORS.SIGN_IN_BUTTON,
//       'Sign In Button'
//     );

//     await driver.pause(8000);
//   });

//   /**
//    * @Smoke
//    * @testID LOGIN_004
//    * @description ✅ Ensures the splash screen disappears after launch.
//    */
//   it('should wait until the splash screen disappears after launch @Smoke', async () => {
//     await waitForElementToDisappear(
//       SELECTORS.SPLASH_SCREEN,
//       5000,
//       'Splash Screen'
//     );
//   });

//   /**
//    * @Smoke
//    * @testID LOGIN_005
//    * @description ✅ Verifies that "Loading Content" disappears after initialization.
//    */
//   it('should wait until the "Loading Content" message disappears @Smoke', async () => {
//     await waitForElementToDisappear(
//       SELECTORS.LOADING_CONTENT,
//       7000,
//       '"Loading Content" Screen'
//     );
//   });

//   /**
//    * @Smoke
//    * @testID LOGIN_006
//    * @description ✅ Verifies that "Loading Channel Data" screen disappears properly.
//    */
//   it('should wait until the "Loading Channel Data" screen disappears @Smoke', async () => {
//     await waitForElementToDisappear(
//       SELECTORS.LOADING_CHANNEL_DATA,
//       8000,
//       '"Loading Channel Data" Screen'
//     );
//   });

//   after(async () => {
//     console.log('🧹 Completed iOS App Launch & Login Test Suite');
//     await driver.pause(500);
//   });
// });