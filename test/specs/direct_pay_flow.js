import { SELECTORS, CONSTANTS } from '../../constants/constants.js';
import { clickVisibleElementandCheck, enterText } from '../../helpers/helper.js';

/**
 * 🧪 Test Suite: Direct Pay Flow in Payment Options
 * -------------------------------------------------
 * 🎯 Purpose:
 * Validates the end-to-end Direct Pay flow, ensuring that:
 *  - User can open the Direct Pay option from the payment section
 *  - Expense and sponsorship details are correctly entered
 *  - Review and submission process completes successfully
 *  - Navigation returns the user to the Dashboard
 *
 * 🏷️ Tags: @Smoke @Regression @E2E @CriticalPath
 */

describe('💳 Direct Pay Flow in Payment Options', () => {
    before(async () => {
        console.log('🚀 Initiating Direct Pay Flow test suite...');
    });

    /**
     * @Smoke 
     * @testID DIRECTPAY_001
     * @description Validates that the user can access the Direct Pay option
     * from the Payment menu and successfully reach the Expense Detail screen.
     */
    it('should open the "Add Payment" menu and select the Direct Pay option @Smoke', async () => {
        const icon = await $('//XCUIElementTypeOther[@name="󰇚 󰐕"]');
        await icon.waitForDisplayed({ timeout: 5000 });
        await tapElement(icon, { position: 'right' });

        await driver.pause(1000);

        await clickVisibleElementandCheck(
            SELECTORS.DIRECT_PAY_OPTION,
            'Direct Pay Option'
        );
    });

    /**
     * @Smoke
     * @testID DIRECTPAY_002
     * @description Ensures expense name, category, and addresses are entered properly
     * before proceeding to the next step.
     */
    it('should fill in expense details and proceed to the next step @Smoke', async () => {
        await clickVisibleElementandCheck(
            SELECTORS.SELECT_DEALERSHIP_ADDRESS,
            'Dealership Address'
        );

        await clickVisibleElementandCheck(
            SELECTORS.SELECT_SHOWROOM_ADDRESS,
            'Showroom Address'
        );


        await enterText(
            SELECTORS.PAYEE_NAME,
            CONSTANTS.PAYEE_NAME,
            'Payee Name');

        await clickVisibleElementandCheck(
            SELECTORS.PAYEE_NAME_LABEL,
            'Payee Name Label'
        );

        await enterText(
            SELECTORS.EXPENSE_NAME,
            CONSTANTS.EXPENSE_NAME,
            'Expense Name input'
        );

        await clickVisibleElementandCheck(
            SELECTORS.EXPENSE_NAME_LABEL,
            'Expense Name Label'
        );

        await clickVisibleElementandCheck(
            SELECTORS.CHOOSE_CATEGORY,
            'Choose Category'
        );
        await clickVisibleElementandCheck(
            SELECTORS.EXPENSE_CATEGORY,
            'Expense Category'
        );
        await clickVisibleElementandCheck(
            SELECTORS.NEXT_BUTTON,
            'Next Button'
        );
    });



    /**
     * @Smoke
     * @testID DIRECTPAY_003
     * @description Validates that sponsorship details are properly filled and user can move forward.
     */
    it('should enter sponsorship details and proceed to the next step @Smoke', async () => {
        await driver.pause(2000);

        await enterText(
            SELECTORS.SPONS_DESCRIPTION_INPUT,
            CONSTANTS.SPONS_DESCRIPTION,
            'Sponsorship Description input'
        );

        await clickVisibleElementandCheck(
            SELECTORS.SPONS_DESCRIPTION_LABEL,
            'Sponsorship Description Label'
        );

        await enterText(
            SELECTORS.SPONS_AMOUNT_INPUT,
            CONSTANTS.SPONS_AMOUNT,
            'Sponsorship Amount input'
        );

        await clickVisibleElementandCheck(
            SELECTORS.SPONS_AMOUNT_LABEL,
            'Sponsorship Amount Label'
        );

         await clickVisibleElementandCheck(
                    `-ios predicate string:type == "XCUIElementTypeOther" AND name == "${today}"`,
                    'Expense Date'
                );
        
        const wheels = await $$(SELECTORS.EXPENSE_DATE_MODAL);
        
        await wheels[0].setValue("16");     // Day
        await wheels[1].setValue("April"); // Month
        await wheels[2].setValue("2020");    // Year

        await clickVisibleElementandCheck(
            SELECTORS.Date_CONFIRM_BUTTON,
            'Date Confirm Button'
                );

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
                            { type: 'pointerMove', duration: 300, x: startX, y: moveEnd }, // slower = smoother
                            { type: 'pointerUp', button: 0 },
                        ],
                    },
                ]);
                await driver.pause(pauseMs);
            }
        };
        // --- Smooth scroll up until "Save as Draft Button" visible ---
        let saveAsDraftBtn;
        for (let i = 0; i < 4; i++) {
            try {
                saveAsDraftBtn = await $(SELECTORS.SAVE_AS_DRAFT_BUTTON);
                if (await saveAsDraftBtn.isDisplayed()) {
                    await saveAsDraftBtn.click();
                    break;
                }
            } catch {
                console.log('⚠️ "Save as Draft Button" not found, continuing to scroll down...');
            }

            await smoothScroll('down', 1, 300);
        }

        if (!saveAsDraftBtn || !(await saveAsDraftBtn.isDisplayed())) {
            console.log('⚠️ "Save as Draft Button" not found after scrolling down.');
            return;
        }

        await driver.pause(1000);
    });

     /**
      * @Smoke
      * @testID RBM-006
      * @description ✅ Navigate to "Drafts" tab to open Draft.
      */
    it('should open Draft when click on "Drafts" tab @Smoke', async () => {
        await driver.pause(6000);

        await clickVisibleElementandCheck(
            SELECTORS.DRAFTS_TAB,
            'Drafts Tab'
        );

        //   // --- Setup scroll parameters ---
        // const { width, height } = await driver.getWindowRect();
        // const startX = width / 2;
        // const startY = height * 0.75; // slightly above bottom
        // const endY = height * 0.25;   // slightly below top

        // const smoothScroll = async (direction = 'down', repeat = 1, pauseMs = 300) => {
        //     for (let i = 0; i < repeat; i++) {
        //         const moveStart = direction === 'down' ? startY : endY;
        //         const moveEnd = direction === 'down' ? endY : startY;
        //         await driver.performActions([
        //             {
        //                 type: 'pointer',
        //                 id: `finger-${direction}-${i}`,
        //                 parameters: { pointerType: 'touch' },
        //                 actions: [
        //                     { type: 'pointerMove', duration: 0, x: startX, y: moveStart },
        //                     { type: 'pointerDown', button: 0 },
        //                     { type: 'pointerMove', duration: 1800, x: startX, y: moveEnd }, // slower = smoother
        //                     { type: 'pointerUp', button: 0 },
        //                 ],
        //             },
        //         ]);
        //         await driver.pause(pauseMs);
        //     }
        // };

        // // --- Step 1: Smooth scroll all the way down ---
        // let prevSource = '';
        // for (let i = 0; i < 1; i++) {
        //     await smoothScroll('down', 1, 300);
        //     const currentSource = await driver.getPageSource();
        //     if (currentSource === prevSource) {
        //         break;
        //     }
        //     prevSource = currentSource;
        // }
        
        await driver.pause(3000);
        // const card = await $(`-ios predicate string:name CONTAINS "Direct Pay"`);
        // await swipeLeft(card);
        // const card = await $(`-ios predicate string:name CONTAINS "Direct Pay"`);

        // await card.touchAction([
        // { action: 'press', x: 250, y: 10 },
        // { action: 'moveTo', x: -200, y: 10 },
        // 'release'
        // ]);

        await clickVisibleElementandCheck(
            SELECTORS.DIR_DRAFT_CARD,
            'Direct Pay Drafts Card'
        );
       const directPayCard = await $('-ios predicate string:name CONTAINS "Direct Pay"');
        await directPayCard.click();
    });


     /**
      * @Smoke
      * @testID RBM-007
      * @description ✅ Clicking Next Button to go to the third step.
      */
    it('should navigate to third step, when clicking Next Button @Smoke', async () => {
        await clickVisibleElementandCheck(
            SELECTORS.NEXT_BUTTON,
            'Next Button'
        );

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

        // --- Step 1: Smooth scroll all the way down ---
        let prevSource = '';
        for (let i = 0; i < 2; i++) {
            await smoothScroll('down', 1, 300);
            const currentSource = await driver.getPageSource();
            if (currentSource === prevSource) {
                break;
            }
            prevSource = currentSource;
        }
        await driver.pause(2000);
         await clickVisibleElementandCheck(
            SELECTORS.NEXT_BUTTON,
            'Next Button'
        );
    });



    /**
       * @Smoke 
       * @testID DIRECTPAY_004
       * @description Confirms that the review screen loads and the user can successfully submit the expense.
       */
    it('should review the entered information and submit the expense request @Smoke', async () => {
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
                            { type: 'pointerMove', duration: 300, x: startX, y: moveEnd }, // slower = smoother
                            { type: 'pointerUp', button: 0 },
                        ],
                    },
                ]);
                await driver.pause(pauseMs);
            }
        };
        // --- Smooth scroll up until "Submit Expense Button" visible ---
        let submitExpenseButton;
        for (let i = 0; i < 4; i++) {
            try {
                submitExpenseButton = await $(SELECTORS.SUBMIT_EXPENSE_REQUEST_BUTTON);
                if (await submitExpenseButton.isDisplayed()) {
                    await submitExpenseButton.click();
                    break;
                }
            } catch {
                console.log('⚠️ "Submit Expense Button" not found, continuing to scroll down...');
            }

            await smoothScroll('down', 1, 300);
        }

        if (!submitExpenseButton || !(await submitExpenseButton.isDisplayed())) {
            console.log('⚠️ "Submit Expense Button" not found after scrolling down.');
            return;
        }

        await driver.pause(2000);
    });


    /**
      * @Smoke
      * @testID DIRECTPAY_005
      * @description ✅ Click on back button to go back and "Save Draft".
      */
    it('should go back to Save Draft @Smoke', async () => {
        await clickVisibleElementandCheck(
            SELECTORS.BACK_BUTTON,
            'Back Button'
        );
        
        await clickVisibleElementandCheck(
            SELECTORS.BACK_BUTTON,
            'Back Button'
        );
        
        await clickVisibleElementandCheck(
            SELECTORS.BACK_BUTTON,
            'Back Button'
        );
        await driver.pause(2000);

        await clickVisibleElementandCheck(  
            SELECTORS.SAVE_DRAFT_BUTTON,
            'Save Draft Button'
        );

         await driver.pause(2000);

         await clickVisibleElementandCheck(
            SELECTORS.BACK_BUTTON,
            'Back Button'
        );
    });



    // /**
    //  * @Smoke
    //  * @testID DIRECTPAY_005
    //  * @description Ensures the user is navigated back to the dashboard after submission.
    //  */
    // it('should navigate back to the Dashboard screen after successful submission @Smoke', async () => {
    //     await driver.pause(1000);
    //     await clickVisibleElementandCheck(
    //         SELECTORS.GO_TO_DASHBOARD_BUTTON,
    //         'Go To Dashboard Button'
    //     );
    // });



    after(async () => {
        console.log('🧹 Completed Direct Pay Flow test suite.');
        await driver.pause(500); // optional cleanup pause
    });
});



/* ---------------------------------------------------------------------
 * Utility Functions
 * --------------------------------------------------------------------- */


/**
 * Performs a tap gesture at a specific position on an element.
 */

 function getTodayDate() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const year = date.getFullYear();
  return `${month}-${day}-${year}`;
}

const today = getTodayDate();

async function tapElement(element, { position = 'center', offsetX = 0, offsetY = 0 } = {}) {
    const { x, y } = await element.getLocation();
    const { width, height } = await element.getSize();

    let tapX = x + width / 2;
    let tapY = y + height / 2;

    // Base on named position
    switch (position) {
        case 'left':
            tapX = x + width * 0.1;
            break;
        case 'right':
            tapX = x + width * 0.9;
            break;
        case 'top':
            tapY = y + height * 0.1;
            break;
        case 'bottom':
            tapY = y + height * 0.9;
            break;
        case 'top-left':
            tapX = x + width * 0.1;
            tapY = y + height * 0.1;
            break;
        case 'top-right':
            tapX = x + width * 0.9;
            tapY = y + height * 0.1;
            break;
        case 'bottom-left':
            tapX = x + width * 0.1;
            tapY = y + height * 0.9;
            break;
        case 'bottom-right':
            tapX = x + width * 0.9;
            tapY = y + height * 0.9;
            break;
        default:
            break; // 'center'
    }

    // Apply custom pixel offsets from current point
    tapX += offsetX;
    tapY += offsetY;

    console.log(`🖱️ Tapping ${position} (offsetX: ${offsetX}, offsetY: ${offsetY}) at (${Math.round(tapX)}, ${Math.round(tapY)})`);

    // Perform tap
    await driver.performActions([
        {
            type: 'pointer',
            id: 'finger1',
            parameters: { pointerType: 'touch' },
            actions: [
                { type: 'pointerMove', duration: 0, x: Math.round(tapX), y: Math.round(tapY) },
                { type: 'pointerDown', button: 0 },
                { type: 'pause', duration: 100 },
                { type: 'pointerUp', button: 0 },
            ],
        },
    ]);
    await driver.releaseActions();
}


/**
 * Swipe element to the left
 * @param {WebdriverIO.Element} element
 */
// export async function swipeLeft(element) {
//   const rect = await element.getRect();

//   await driver.performActions([
//     {
//       type: 'pointer',
//       id: 'finger1',
//       parameters: { pointerType: 'touch' },
//       actions: [
//         { type: 'pointerMove', duration: 0, x: rect.x + rect.width - 5, y: rect.y + rect.height / 2 },
//         { type: 'pointerDown', button: 0 },
//         { type: 'pointerMove', duration: 500, x: rect.x + 10, y: rect.y + rect.height / 2 },
//         { type: 'pointerUp', button: 0 }
//       ]
//     }
//   ]);
// }
