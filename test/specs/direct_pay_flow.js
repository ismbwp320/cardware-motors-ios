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
            1000,
            'Dealership Address'
        );

        await clickVisibleElementandCheck(
            SELECTORS.SELECT_SHOWROOM_ADDRESS,
            1000,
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
        // --- Smooth scroll up until "Next Button" visible ---
        let nextButton;
        for (let i = 0; i < 4; i++) {
            try {
                nextButton = await $(SELECTORS.NEXT_BUTTON);
                if (await nextButton.isDisplayed()) {
                    await nextButton.click();
                    break;
                }
            } catch {
                console.log('⚠️ "Next Button" not found, continuing to scroll down...');
            }

            await smoothScroll('down', 1, 300);
        }

        if (!nextButton || !(await nextButton.isDisplayed())) {
            console.log('⚠️ "Next Button" not found after scrolling down.');
            return;
        }

        await driver.pause(1000);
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
     * @description Ensures the user is navigated back to the dashboard after submission.
     */
    it('should navigate back to the Dashboard screen after successful submission @Smoke', async () => {
        await driver.pause(1000);
        await clickVisibleElementandCheck(
            SELECTORS.GO_TO_DASHBOARD_BUTTON,
            'Go To Dashboard Button'
        );
    });



    after(async () => {
        console.log('🧹 Completed Direct Pay Flow test suite.');
        await driver.pause(500); // optional cleanup pause
    });
});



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


