import { SELECTORS } from '../../constants/constants.js';
import { clickVisibleElementandCheck } from '../../helpers/helper.js';

/**
 * 🧪 Test Suite: Notification Flow
 * --------------------------------------------------------
 * 🎯 Purpose:
 * Validates that the user can successfully check notifications.
 * 🏷️ Tags: @Smoke @Regression @E2E @Critical
 */

describe('🧭 Verify User Notification Flow after Login', () => {
  before(async () => {
    console.log('🚀 Starting notification validation...');
  });

  /**
   * @Smoke
   * @testID NOTIF_001
   * @description Ensures the "Menu" icon is functional and triggers sidebar visibility.
   */
  it('should open the sidebar menu when tapping on the "Menu" icon @Smoke', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.MENU_ICON,
      'Menu Icon'
    );
  });

  /**
    * @Smoke
    * @testID NOTIF_002
    * @description Verifies that the Notifications tab functions correctly and displays the user's notifications.
    * Confirms that the user can interact with the notifications after completing the login flow.
    */
  it('should open the Notifications tab when tapping on it @Smoke', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.NOTIFICATIONS_TAB,
      'Notifications Tab'
    );
  });

//   /**
//     * @Smoke
//     * @testID NOTIF_003
//     * @description Verifies that the System Alert functions correctly and navigates as expected.
//     */
//   it('should open the alert screen when tapping on system alert @Smoke', async () => {
//     // await clickVisibleElementandCheck(
//     //   SELECTORS.SYSTEM_ALERT,
//     //   'System Alert'
//     // );
//     const alerts = await $$('XCUIElementTypeOther');
//     await alerts[0].click(); // clicks the first visible "Other" element
//     await driver.pause(3000);
//   });

//   /**
//     * @Smoke
//     * @testID NOTIF_004
//     * @description Verifies that the back navigation navigates as expected.
//     */
//   it('should navigate back when tapping on back button @Smoke', async () => {
//     // Locate all buttons inside this container
//     await driver.pause(5000);
//     const container = await $('-ios predicate string:name == "  "');
//     const icons = await container.$$('XCUIElementTypeButton');

//     // Click first icon (leftmost)
//     await icons[0].click();
//     await driver.pause(5000);
//   });

   /**
    * @Smoke
    * @testID NOTIF_005
    * @description Verifies that the Connect Tab functions correctly and navigates as expected.
    */
  it('should open the Connect Tab when tapping on it @Smoke', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.CONNECT_TAB,
      'Connect Tab'
    );
  });

//   /**
//     * @Smoke
//     * @testID NOTIF_006
//     * @description Verifies that the System Alert functions correctly and navigates as expected.
//     */
//   it('should open the alert screen when tapping on system alert @Smoke', async () => {
//    const menuButton = await $(`-ios predicate string:type == 'XCUIElementTypeButton' AND name == ''`);
//   await menuButton.click();
//     // await clickVisibleElementandCheck(
//     //   SELECTORS.SYSTEM_ALERT,
//     //   'System Alert'
//     // );
//     await driver.pause(5000);
//   });

 


  after(async () => {
    console.log('🧹 Completed User Notification Flow Test Suite.');
    await driver.pause(500); // optional cleanup pause
  });
});

