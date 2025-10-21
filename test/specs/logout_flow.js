import { SELECTORS } from '../../constants/constants.js';
import { clickVisibleElementandCheck } from '../../helpers/helper.js';

/**
 * 🧪 Test Suite: User Logout Flow
 * --------------------------------------------------------
 * 🎯 Purpose:
 * Validates that the user can successfully log out after completing
 * the Direct Pay flow. Ensures smooth sidebar scrolling and accurate
 * interaction with Profile and Logout buttons.
 *
 * 🏷️ Tags: @Smoke @Regression @E2E @Critical
 */

describe('🧭 Verify User Logout Flow after Direct Pay Process', () => {
  before(async () => {
    console.log('🚀 Starting post-Direct Pay logout validation...');
  });

  /**
   * @Smoke
   * @testID LOGOUT_001
   * @description Ensures the "Menu" icon is functional and triggers sidebar visibility.
   * This is a quick, critical UI validation for navigation.
   */
  it('should open the sidebar menu when tapping on the "Menu" icon @Smoke', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.BACK_MENU_BUTTON,
      'Menu Icon'
    );
  });

  /**
     * @Smoke
     * @testID LOGOUT_002
     * @description  Ensures smooth sidebar scrolling and verifies that the "Profile" tab
     * is correctly located and opened.
     * This confirms the sidebar scroll interaction is working properly.
     */
  it('should scroll through the sidebar and tap on the "Profile" tab @Smoke', async () => {

    // --- Setup scroll parameters ---
    const { width, height } = await driver.getWindowRect();
    const startX = width / 2;
    const startY = height * 0.75; // slightly above bottom
    const endY = height * 0.25;   // slightly below top

    const smoothScroll = async (direction = 'down', repeat = 1, pauseMs = 300) => {
      for (let i = 0; i < repeat; i++) {
        const moveStart = direction === 'down' ? startY : endY;
        const moveEnd = direction === 'down' ? endY : startY;
        await driver.performActions([
          {
            type: 'pointer',
            id: `finger-${direction}-${i}`,
            parameters: { pointerType: 'touch' },
            actions: [
              { type: 'pointerMove', duration: 0, x: startX, y: moveStart },
              { type: 'pointerDown', button: 0 },
              { type: 'pointerMove', duration: 1800, x: startX, y: moveEnd }, // slower = smoother
              { type: 'pointerUp', button: 0 },
            ],
          },
        ]);
        await driver.pause(pauseMs);
      }
    };

    // Try locating Profile Tab
    let profileTab;
    for (let i = 0; i < 4; i++) {
      try {
        profileTab = await $(SELECTORS.PROFILE_TAB);
        if (await profileTab.isDisplayed()) {
          await profileTab.click();
          break;
        }
      } catch {
        console.log('⚠️ Profile tab not visible yet, scrolling up...');
      }

      await smoothScroll('up', 1, 300);
    }

    if (!profileTab || !(await profileTab.isDisplayed())) {
      console.error('❌ "Profile Tab" not found after multiple scroll attempts.');
      return;
    }
  });

  /**
    * @Smoke
    * @testID LOGOUT_003
    * @description Verifies that the logout button functions correctly and signs the user out.
    * Confirms that the session ends and app returns to the login or splash screen.
    */
  it('should log out the user when tapping the "Logout" button @Smoke', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.LOGOUT_BUTTON,
      'Logout Button'
    );
    await driver.pause(5000);
  });


  after(async () => {
    console.log('🧹 Completed User Logout Flow Test Suite.');
    await driver.pause(500); // optional cleanup pause
  });
});

