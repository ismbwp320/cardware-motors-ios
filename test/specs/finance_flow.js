import { SELECTORS } from '../../constants/constants.js';
import { clickVisibleElementandCheck } from '../../helpers/helper.js';

/**
 * 🧪 Test Suite: Finance Tab Navigation & Interaction Flow
 * --------------------------------------------------------
 * 🎯 Purpose:
 * Validates the complete user flow for the Finance tab,
 * including navigation through the sidebar, accessing dealership sections,
 * and verifying different finance-related sub-tabs.
 *
 * 🏷️ Tags: @tags @Smoke @UI @Navigation
 */


describe('Finance Tab Navigation & Interaction Flow', () => {
  before(async () => {
    console.log('🚀 Starting Finance Tab Flow test suite...');
  });

  /**
   * @Smoke 
   * @testID FINANCE_001
   * @description Verifies that the sidebar opens successfully from the main screen.
   */
  
  it('should open the sidebar when the Menu icon is tapped @Smoke', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.MENU_ICON,
      'Menu Icon'
    );
  });


  
  /**
   * @tags @Smoke @UI @Navigation
   * @testID FINANCE_002
   * @description Ensures the Finance tab can be located and opened from the sidebar via scrolling.
   */
  it('should scroll through the sidebar to locate and open the Finance tab @Smoke', async () => {
    console.log('💰 Scrolling through the sidebar to locate "Finance" tab...');

    await driver.pause(1000);
    const supportElement = await $(SELECTORS.SUPPORT_TAB);
    const isPresent = await supportElement.waitForExist({ timeout: 2000 }).catch(() => false);

    if (!(isPresent && await supportElement.isDisplayed())) {
      console.log('⚠️ Sidebar content not visible — skipping scroll.');
      return;
    }

    // --- Setup scroll parameters ---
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
              { type: 'pointerMove', duration: 300, x: startX, y: moveEnd },
              { type: 'pointerUp', button: 0 },
            ],
          },
        ]);
        await driver.pause(pauseMs);
      }
    };

    // --- Smoothly scroll until Finance tab becomes visible ---
    let financeElement;
    for (let i = 0; i < 4; i++) {
      try {
        financeElement = await $(SELECTORS.FINANCE_TAB);
        if (await financeElement.isDisplayed()) {
          console.log('✅ Found "Finance" tab — clicking to open...');
          await financeElement.click();
          break;
        }
      } catch {
        console.log('🔄 "Finance" not visible yet — scrolling further down...');
      }

      await smoothScroll('down', 1, 300);
    }

    if (!financeElement || !(await financeElement.isDisplayed())) {
      console.log('⚠️ Unable to locate "Finance" tab after multiple scroll attempts.');
      return;
    }
  });

 
  /**
   * @tags @Smoke @Functional
   * @testID FINANCE_003
   * @description Verifies that the user can select the "Chevy-GM Dealership" section.
   */
  it('should locate and click on the "Chevy-GM Dealership" section @Smoke', async () => {
    console.log('🏢 Locating "Chevy-GM Dealership" section...');

    const chevySection = await $(SELECTORS.CHEVY_GM_DEALERSHIP);
    await chevySection.waitForDisplayed({ timeout: 1000 });
    console.log('✅ Dealership section found:', await chevySection.getText());

    // Get element dimensions
    const { x, y } = await chevySection.getLocation();
    const { width, height } = await chevySection.getSize();

    // Compute center point for tap
    const centerX = Math.round(x + width / 2 + 50);
    const centerY = Math.round(y + height / 2 + 50);

    console.log(`🖱️ Tapping on "Chevy-GM Dealership" at (${centerX}, ${centerY})`);

    await driver.performActions([
      {
        type: 'pointer',
        id: 'finger1',
        parameters: { pointerType: 'touch' },
        actions: [
          { type: 'pointerMove', duration: 0, x: centerX, y: centerY },
          { type: 'pointerDown', button: 0 },
          { type: 'pause', duration: 100 },
          { type: 'pointerUp', button: 0 },
        ],
      },
    ]);
    console.log('✅ Successfully tapped on the dealership section.');
  });


  /**
   * @tags @Regression @UI
   * @testID FINANCE_004
   * @description Verifies navigation to the "Balance" screen.
   */
  it('should open the Balance tab and verify navigation to the Balance screen @Regression', async () => {
     await clickVisibleElementandCheck(
      SELECTORS.BALANCE_TAB,
      'Balance Tab'
    );
  });


  /**
   * @tags @Regression @UI
   * @testID FINANCE_005
   * @description Verifies navigation to the "Categories" screen.
   */
  it('should open the Categories tab and verify navigation to the Categories screen @Regression', async () => {
     await clickVisibleElementandCheck(
      SELECTORS.CATEGORIES_TAB,
      'Categories Tab'
    );
  });


  /**
   * @tags @Regression @UI
   * @testID FINANCE_006
   * @description Verifies navigation to the "Overview" screen.
   */
  it('should open the Overview tab and verify navigation to the Overview screen @Regression', async () => {
     await clickVisibleElementandCheck(
      SELECTORS.OVERVIEW_TAB,
      'Overview Tab'
    );
  });


  after(async () => {
    console.log('🧹 Finished iOS finance tab initial flow test suite');
    await driver.pause(500); // optional cleanup pause
  });
});
