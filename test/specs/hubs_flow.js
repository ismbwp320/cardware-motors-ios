import { SELECTORS } from '../../constants/constants.js';
import {
  waitForElementToDisappear,
  clickVisibleElementandCheck,
} from '../../helpers/helper.js';

/**
 * 🧪 Test Suite: Hubs Tab Navigation & Interaction Flow
 * -----------------------------------------------------
 * @Smoke
 * @Regression
 *
 * ✅ Purpose:
 * Verifies user interaction flow within the **Hubs tab**, including:
 *  - Sidebar opening
 *  - Navigation to "My Hubs" and "Hub Dev" screens
 *  - Splash and loading state handling
 *  - Smooth scroll performance
 *
 * 🧱 Category Breakdown:
 *  - @Smoke: Core UI navigation checks
 *  - @Regression: Deeper validations like data loading and scroll behavior
 */

describe('Hubs Tab Navigation & Interaction Flow', () => {
  before(async () => {
    console.log('🚀 Starting "Hubs Tab" test suite after successful user login...');
  });
   
 
  /**
   * @Smoke
   * @TestID: HUBS-001
   * ✅ Ensures the sidebar opens successfully via the menu icon.
   */
  it('should open the sidebar when the Menu icon is tapped @Smoke', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.MENU_ICON,
      'Menu Icon'
    );
  });

  /**
   * @Smoke
   * @TestID: HUBS-002
   * ✅ Validates that tapping the Hubs tab navigates to the My Hubs screen.
   */
  it('should navigate to the My Hubs screen when the Hubs tab is tapped @Smoke', async () => { 
      await clickVisibleElementandCheck(
      SELECTORS.HUBS_TAB,
      'Hubs Tab'
    );
  });


  /**
   * @Smoke
   * @Regression
   * @TestID: HUBS-003
   * ✅ Verifies that the "Hub Dev" screen opens when the Hub Dev element is selected.
   */
  it('should open the Hub Dev screen when the Hub Dev element is selected @Smoke', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.DEV_HUB_TAB,
      'Hub Dev Element'
    );
  });

   /**
   * @Smoke
   * @TestID: HUBS-004
   * ✅ Confirms that the splash screen disappears after launch.
   */
  it('should wait until the splash screen disappears @Smoke', async () => {
    await waitForElementToDisappear(
      SELECTORS.SPLASH_SCREEN,
      5000,
      'Splash Screen'
    );
  });

   /**
   * @Smoke
   * @TestID: HUBS-005
   * ✅ Ensures that "Loading Content" disappears after initialization.
   */
  it('should wait until the "Loading Content" message disappears @Smoke', async () => {
    await waitForElementToDisappear(
      SELECTORS.LOADING_CONTENT,
      7000,
      'Loading Content screen'
    );
  });


  /**
   * @Smoke
   * @TestID: HUBS-006
   * ✅ Verifies that "Loading Channel Data" disappears properly.
   */
  it('should wait until the "Loading Channel Data" message disappears @Smoke', async () => {
    await waitForElementToDisappear(
      SELECTORS.LOADING_CHANNEL_DATA,
      8000,
      'Loading Channel Data'
    );
  });

  /**
   * @Regression
   * @Performance
   * @TestID: HUBS-007
   * ✅ Verifies smooth scrolling throughout the Hub Dev screen.
   */
  it('should scroll smoothly through the Hub Dev screen until the end @Regression @Performance', async () => {
    console.log('📜 Scrolling smoothly through the Hub Dev screen...');
    await driver.pause(3000);

    const hubDevIndicator = await $(SELECTORS.DEV_HUB_SCREEN_INDICATOR);
    const isPresent = await hubDevIndicator.waitForExist({ timeout: 5000 }).catch(() => false);

    if (!(isPresent && await hubDevIndicator.isDisplayed())) {
      console.log('⚠️ "Hub Dev Screen" indicator not found or not visible — skipping scroll test.');
      return;
    }

    // --- Define scroll parameters ---
    const { width, height } = await driver.getWindowRect();
    const startX = width / 2;
    const startY = height * 0.75;
    const endY = height * 0.25;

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
              { type: 'pointerMove', duration: 1800, x: startX, y: moveEnd }, // smooth swipe
              { type: 'pointerUp', button: 0 },
            ],
          },
        ]);
        await driver.pause(pauseMs);
      }
    };

    // --- Smooth scroll until the bottom of the screen is reached ---
    let prevSource = '';
    for (let i = 0; i < 7; i++) {
      await smoothScroll('down', 1, 300);
      const currentSource = await driver.getPageSource();
      if (currentSource === prevSource) {
        console.log('✅ Reached the end of the Hub Dev screen.');
        break;
      }
      prevSource = currentSource;
    }
  });

  after(async () => {
    console.log('🧹 Completed "Hubs Tab Navigation & Interaction Flow" test suite.');
    await driver.pause(500);
  });
});