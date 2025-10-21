import { SELECTORS, CONSTANTS } from '../../constants/constants.js';
import {
    clickVisibleElementandCheck,
    enterText,
} from '../../helpers/helper.js';

/**
 * 🧪 Test Suite: Reimbursement Submission Flow – Payment Options
 * -------------------------------------------------------------
 * @Smoke
 * @Regression
 *
 * ✅ Purpose:
 * Validates that users can successfully create and submit a reimbursement request
 * from opening the reimbursement menu to verifying submission on the dashboard.
 *
 * 🧱 Test Category Breakdown:
 *  - @Smoke: Basic navigation and form accessibility checks.
 *  - @Regression: Full reimbursement creation, form filling, submission, and post-submission validation.
 */

describe('Reimbursement Flow – Payment Options', () => {
    before(async () => {
        console.log('🚀 Starting Reimbursement Flow Tests...');
    });


    /**
    * @Smoke
    * @TestID: RBM-001
    * @description ✅ Opens reimbursement options from the main screen.
    */
    it('should open the plus icon to expand reimbursement options @Smoke', async () => {
        const icon = await $('//XCUIElementTypeOther[@name="󰇚 󰐕"]');
        await icon.waitForDisplayed({ timeout: 5000 });
        await tapElement(icon, { position: 'right' });
    });


    /**
      * @Smoke
      * @Regression
      * @TestID: RBM-002
      * @description ✅ Selects the reimbursement option and navigates to the Expense Detail screen.
      */
    it('should select the "Reimbursement" option and navigate to the Expense Detail screen @Smoke @Regression', async () => {
        await driver.pause(1000);
        await clickVisibleElementandCheck(
            SELECTORS.SELECT_REIMBURSEMENT_OPTION,
            'Reimbursement Option'
        );
    });


    /**
      * @Smoke
      * @TestID: RBM-003
      * @description ✅ Enters expense details including address, name, and category.
      */
    it('should enter expense details and proceed to the next step @Smoke', async () => {

        await clickVisibleElementandCheck(
            SELECTORS.SELECT_DEALERSHIP_ADDRESS,
            'Dealership Address'
        );

        await clickVisibleElementandCheck(
            SELECTORS.SELECT_SHOWROOM_ADDRESS,
            'Showroom Address'
        );

        await enterText(SELECTORS.EXPENSE_NAME, CONSTANTS.EXPENSE_NAME, 'Expense Name input');

        await clickVisibleElementandCheck(
            SELECTORS.EXPENSE_NAME_LABEL,
            'Expense Name Label'
        );
        await clickVisibleElementandCheck(
            SELECTORS.OPEN_EXPENSE_DESC_MODAL,
            1000,
            'Open Expense Description Modal'
        );

        // Locate and enter the expense description
        await enterText(SELECTORS.EXPENSE_DESCRIPTION, CONSTANTS.EXPENSE_DESCRIPTION, 'Expense Description input');

        await clickVisibleElementandCheck(
            SELECTORS.EXPENSE_DESCRIPTION_INFO,
            'Expense Description Info'
        );

        await clickVisibleElementandCheck(
            SELECTORS.SAVE_EXPENSE_BUTTON,
            'Save Expense Button'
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
      * @TestID: RBM-004
      *  @description ✅ Adds invoice details and selects exception type before proceeding.
      */
    it('should enter expense information and proceed to the final step @Smoke', async () => {
        await driver.pause(2000);

        await enterText(SELECTORS.INVOICE_NUMBER, CONSTANTS.INVOICE_NUMBER, 'Invoice Number input');

        await enterText(SELECTORS.TOTAL_EXPENSE_AMOUNT, CONSTANTS.TOTAL_EXPENSE_AMOUNT, 'Total Expense Amount input');

        await clickVisibleElementandCheck(
            SELECTORS.EXPENSE_DATE_LABEL,
            'Expense Date Label'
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
            SELECTORS.EXCEPTION_TYPE,
            'Exception Type'
        );

        await clickVisibleElementandCheck(
            SELECTORS.EXCEPTION_TYPE_OPTION,
            'Exception Type Option'
        );
        await clickVisibleElementandCheck(
            SELECTORS.NEXT_BUTTON,
            'Next Button'
        );

        await driver.pause(1000);
    });



    /**
       * @Smoke
       * @TestID: RBM-005
       * @description ✅ Fills submitter details, performs signature, and submits reimbursement.
       */
    it('should fill submitter details, sign, and submit the reimbursement request @Smoke', async () => {
        await driver.pause(2000);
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

        await enterText(
            SELECTORS.SUBMITER_NAME,
            CONSTANTS.SUBMITTER_NAME,
            'Submitter Name input'
        );

        await clickVisibleElementandCheck(
            SELECTORS.SUBMITER_NAME_LABEL,
            'Submitter Name Label'
        );

        await clickVisibleElementandCheck(
            SELECTORS.TAP_KEY,
            'Tap to Sign'
        );
        await clickVisibleElementandCheck(
            SELECTORS.SIGN_HERE,
            'Sign Section'
        );

        await clickVisibleElementandCheck(
            SELECTORS.SAVE_BUTTON,
            'Save Button'
        );

        await clickVisibleElementandCheck(
            SELECTORS.SUBMIT_EXPENSE_REQUEST_BUTTON,
            'Submit Expense Request Button'
        );

        await driver.pause(1000);
    });


    /**
     * @Smoke
     * @Regression
     * @TestID: RBM-006
     * @description ✅ Navigates to Budget Dashboard after submission.
     */
    it('should navigate to the Budget Dashboard after successful submission @Smoke @Regression', async () => {
        await driver.pause(1000);
        await clickVisibleElementandCheck(
            SELECTORS.GO_TO_DASHBOARD_BUTTON,
            'Go To Dashboard Button'
        );
    });


    /**
      * @Smoke
      * @TestID: RBM-007
      * @description ✅ Verifies the "Chevy-GM Dealership" section appears post-submission.
      */
    it('should locate and select the "Chevy-GM Dealership" section @Smoke', async () => {
        const chevySection = await $(SELECTORS.CHEVY_GM_DEALERSHIP);

        await chevySection.waitForDisplayed({ timeout: 1000 });
        console.log('✅ Located Chevy-GM Dealership:', await chevySection.getText());

        // Get element position and size
        const { x, y } = await chevySection.getLocation();
        const { width, height } = await chevySection.getSize();

        // ✅ Calculate click position (center + small offset)
        const centerX = Math.round(x + width / 2 + 50);  // +10px right
        const centerY = Math.round(y + height / 2 + 50); // +10px down

        console.log(`🖱️ Tapping at adjusted coordinates (${centerX}, ${centerY})`);

        // ✅ Use W3C touch action (Appium 2.x standard)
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
    });


    after(async () => {
        console.log('🧹 Completed Reimbursement Flow Test Suite');
        await driver.pause(500); // optional cleanup pause
    });
});



/* ---------------------------------------------------------------------
 * Utility Functions
 * --------------------------------------------------------------------- */


/**
 * Performs a tap gesture at a specific position on an element.
 */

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

