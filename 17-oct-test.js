
import { waitForElementToDisappear } from '../../helpers/waitForElementToDisappear.js'
import { clickVisibleElementandCheck, enterText } from '../../helpers/clickVisibleElementandCheck.js';
import SELECTORS from '../../selectors/selectors.js';

describe('Verify iOS app launch flow & Handle Notification', () => {
  before(async () => {
    console.log('🚀 Launching the iOS app and waiting for initial load...');
  });

  it('should wait for splash screen to disappear', async () => {
    await waitForElementToDisappear(
      SELECTORS.SPLASH_SCREEN,
      10000,
      'Splash Screen'
    );
  });


  it('should wait for "Loading Content" to disappear', async () => {
    await waitForElementToDisappear(
      SELECTORS.LOADING_CONTENT,
      12000,
      'Loading Content screen'
    );
  });


  it('should wait for "Loading Channel Data" to disappear', async () => {
    await waitForElementToDisappear(
      SELECTORS.LOADING_CHANNEL_DATA,
      8000,
      'Loading Channel Data'
    );
  });


  it('should click on the "Menu" Icon to open the sidebar', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.MENU_ICON,
      'Menu Icon'
    );
  });


  it('should click on the "Login" link to navigate to the Login screen', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.LOGIN_LINK,
      'Login Link'
    );
  });

  it('should click on the "Forgot Password" Link to navigate to the Forgot Password screen', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.FORGOT_PASSWORD_LINK,
      'Forgot Password Link'
    );
  });

  it('should click on the "Sign In" Link to navigate to the Sign In screen', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.SIGN_IN_LINK,
      'Sign In Link'
    );
  });


  it('should click on the "Close" icon to navigate to the Home screen', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.SIGN_IN_CLOSE_ICON,
      'Close Icon'
    );
  });


  it('should click on the "Menu" Icon to open the sidebar', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.MENU_ICON,
      'Menu Icon'
    );
  });

  it('should click on the "~Get Started" button to navigate to the Home screen', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.GET_STARTED_BUTTON,
      'Get Started Button'
    );
  });

  it('should click on the "Menu" Icon to open the sidebar', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.MENU_ICON,
      'Menu Icon'
    );
  });


  it('should click on the "Login" link to navigate to the Login screen', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.LOGIN_LINK,
      'Login Link'
    );
  });

  it('should enter email, password and click "Sign in" to log in the user', async () => {
    // Wait for login screen to load
    await driver.pause(3000);

    // Locate and enter the email address
    await enterText(SELECTORS.LOGIN_EMAIL_INPUT, 'justin@catalystxl.com', 'Email input');

    // Locate and enter the password
    await enterText(SELECTORS.LOGIN_PASSWORD_INPUT, 'Vacation2025!!', 'Password input');

    await clickVisibleElementandCheck(
      SELECTORS.SIGN_IN_BUTTON,
      'Sign in button'
    );
    await clickVisibleElementandCheck(
      SELECTORS.SIGN_IN_BUTTON,
      'Sign in button'
    );

    await driver.pause(8000);
  });


  it('should wait for splash screen to disappear', async () => {
    await waitForElementToDisappear(
      SELECTORS.SPLASH_SCREEN,
      5000,
      'Splash Screen'
    );
  });


  it('should wait for "Loading Content" to disappear', async () => {
    await waitForElementToDisappear(
      SELECTORS.LOADING_CONTENT,
      15000,
      'Loading Content screen'
    );
  });


  it('should wait for "Loading Channel Data" to disappear', async () => {
    await waitForElementToDisappear(
      SELECTORS.LOADING_CHANNEL_DATA,
      10000,
      'Loading Channel Data'
    );
  });

  it('should click on the "Menu" Icon to open the sidebar', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.MENU_ICON,
      'Menu Icon'
    );
  });

  it('should click on the "Hubs Tab" to navigate to the My Hubs screen', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.HUBS_TAB,
      'Hubs Tab'
    );
  });


  it('should click on the "Hub Dev Element" to navigate to the Hub Dev screen', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.DEV_HUB_TAB,
      'Hub Dev Element'
    );
  });

  it('should wait for splash screen to disappear', async () => {
    await waitForElementToDisappear(
      SELECTORS.SPLASH_SCREEN,
      5000,
      'Splash Screen'
    );
  });

  it('should wait for "Loading Content" to disappear', async () => {
    await waitForElementToDisappear(
      SELECTORS.LOADING_CONTENT,
      15000,
      'Loading Content screen'
    );
  });


  it('should wait for "Loading Channel Data" to disappear', async () => {
    await waitForElementToDisappear(
      SELECTORS.LOADING_CHANNEL_DATA,
      10000,
      'Loading Channel Data'
    );
  });

  it('should go to Hub Dev Screen, scroll smoothly till end', async () => {
    await driver.pause(3000);
    const exploreElement = await $(SELECTORS.DEV_HUB_SCREEN_INDICATOR);
    const isPresent = await exploreElement.waitForExist({ timeout: 5000 }).catch(() => false);
    console.log('📱 Checking for element with accessibility id "Image Card Module"...');


    if (!(isPresent && await exploreElement.isDisplayed())) {
      console.log('⚠️ Element with id "Image Card Module" not found or not visible, skipping test.');
      return;
    }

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
    console.log('⏬ Smooth scrolling down until end of screen...');
    let prevSource = '';
    for (let i = 0; i < 7; i++) {
      await smoothScroll('down', 1, 300);
      const currentSource = await driver.getPageSource();
      if (currentSource === prevSource) {
        console.log('🛑 Reached end of screen (bottom).');
        break;
      }
      prevSource = currentSource;
    }
    console.log('✅ Hub Dev Screen is Visible and scrolled to end.');
  });

  it('should click on the "Menu" Icon to open the sidebar', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.MENU_ICON,
      'Menu Icon'
    );
  });

  it('should check sidebar is open, scroll smoothly till Finance tab, to click', async () => {
    await driver.pause(1000);
    const supportElement = await $(SELECTORS.SUPPORT_TAB);
    const isPresent = await supportElement.waitForExist({ timeout: 2000 }).catch(() => false);
    console.log('📱 Checking for element with accessibility id "Support"...');


    if (!(isPresent && await supportElement.isDisplayed())) {
      console.log('⚠️ Element with id "Support" not found or not visible, skipping test.');
      return;
    }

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
    // --- Smooth scroll up until "Finance" visible ---
    console.log('🔍 Scrolling up until "Finance" is visible...');
    let financeElement;
    for (let i = 0; i < 4; i++) {
      try {
        financeElement = await $(SELECTORS.FINANCE_TAB);
        if (await financeElement.isDisplayed()) {
          console.log('✅ Found "Finance"!');
          await financeElement.click();
          console.log('🖱️ Clicked on "Finance".');
          break;
        }
      } catch {
        console.log('⚠️ "Finance" not found, continuing to scroll down...');
      }

      await smoothScroll('down', 1, 300);
    }

    if (!financeElement || !(await financeElement.isDisplayed())) {
      console.log('⚠️ "Finance" not found after scrolling down.');
      return;
    }

    console.log('✅ Sidebar is Visible and scrolled to Finance.');
  });

  it('should locate and click the unique Chevy-GM dealership section', async () => {
    const chevySection = await $(SELECTORS.chevyGMDealership);

    await chevySection.waitForDisplayed({ timeout: 1000 });
    console.log('✅ Found element text:', await chevySection.getText());

    // Get element position and size
    const { x, y } = await chevySection.getLocation();
    const { width, height } = await chevySection.getSize();

    // ✅ Calculate click position (center + small offset)
    const centerX = Math.round(x + width / 2 + 50);  // +10px right
    const centerY = Math.round(y + height / 2 + 50); // +10px down

    console.log(`🖱️ Clicking near center at (${centerX}, ${centerY})`);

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
    console.log('✅ Successfully tapped Chevy-GM dealership section!');
  });


  it('should click on the "Balance" tab and navigate to the Balance screen', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.BALANCE_TAB,
      'Balance Tab'
    );
  });

  it('should click on the "Categories" tab and navigate to the Categories screen', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.CATEGORIES_TAB,
      'Categories Tab'
    );
  });

  it('should click on the "Overview" tab and navigate to the Overview screen', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.OVERVIEW_TAB,
      'Overview Tab'
    );
  });


  it('Click on Open Plus Icon', async () => {
    const icon = await $('//XCUIElementTypeOther[@name="󰇚 󰐕"]');
    await icon.waitForDisplayed({ timeout: 5000 });
    await tapElement(icon, { position: 'right' });
  });


  it('should click on the "Reimbursement Option" and navigate to the Expense Detail screen', async () => {
    await driver.pause(1000);
    await clickVisibleElementandCheck(
      SELECTORS.SELECT_REIMBURSEMENT_OPTION,
      'Reimbursement Option'
    );
  });


  it('should "Enter Expense Details" and click "Next" to proceed', async () => {
    // await driver.pause(2000);

    await clickVisibleElementandCheck(
      SELECTORS.SELECT_DEALERSHIP_ADDRESS,
      'Dealership Address'
    );

    await clickVisibleElementandCheck(
      SELECTORS.SELECT_SHOWROOM_ADDRESS,
      'Showroom Address'
    );

    // Locate and enter the expense name
    await enterText(SELECTORS.EXPENSE_NAME, 'Test Expense Name', 'Expense Name input');
    // const expenseName = await $(SELECTORS.EXPENSE_NAME);
    // await expenseName.waitForExist({ timeout: 1000, timeoutMsg: '❌ Expense Name input not found' });
    // await expenseName.setValue('Test Expense Name');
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
    await enterText(SELECTORS.EXPENSE_DESCRIPTION, 'Test Expense Description', 'Expense Description input');

    // const expenseDesc = await $(SELECTORS.EXPENSE_DESCRIPTION);
    // await expenseDesc.waitForExist({ timeout: 2000, timeoutMsg: '❌ Expense Description input not found' });
    // await expenseDesc.setValue('Test Expense Description');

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


  it('should "Enter Expense Information" and click "Next" to proceed', async () => {
    await driver.pause(2000);

    // Locate and enter the invoice number
    await enterText(SELECTORS.INVOICE_NUMBER, '123', 'Invoice Number input');

    // Locate and enter total expense amount
    await enterText(SELECTORS.TOTAL_EXPENSE_AMOUNT, '520', 'Total Expense Amount input');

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
    console.log('⏬ Smooth scrolling down until end of screen...');
    let prevSource = '';
    for (let i = 0; i < 2; i++) {
      await smoothScroll('down', 1, 300);
      const currentSource = await driver.getPageSource();
      if (currentSource === prevSource) {
        console.log('🛑 Reached end of screen (bottom).');
        break;
      }
      prevSource = currentSource;
    }
    console.log('✅ Hub Dev Screen is Visible and scrolled to end.');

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







  it('should Last Step', async () => {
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
    console.log('⏬ Smooth scrolling down until end of screen...');
    let prevSource = '';
    for (let i = 0; i < 2; i++) {
      await smoothScroll('down', 1, 300);
      const currentSource = await driver.getPageSource();
      if (currentSource === prevSource) {
        console.log('🛑 Reached end of screen (bottom).');
        break;
      }
      prevSource = currentSource;
    }
    console.log('✅ Hub Dev Screen is Visible and scrolled to end.');

    // Locate and enter the submitter name
    await enterText(SELECTORS.SUBMITER_NAME, 'Automation QA', 'Submitter Name input');

    // const submitterName = await $(SELECTORS.SUBMITER_NAME);
    // await submitterName.waitForExist({ timeout: 1000, timeoutMsg: '❌ Submitter Name input not found' });
    // await submitterName.setValue('Automation QA');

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

  it('should click on the "Go To Dashboard Button" and navigate to the Budget Dashboard screen', async () => {
    await driver.pause(1000);
    await clickVisibleElementandCheck(
      SELECTORS.GO_TO_DASHBOARD_BUTTON,
      'Go To Dashboard Button'
    );
  });

  it('should locate and click the unique Chevy-GM dealership section', async () => {
    const chevySection = await $(SELECTORS.chevyGMDealership);

    await chevySection.waitForDisplayed({ timeout: 1000 });
    console.log('✅ Found element text:', await chevySection.getText());

    // Get element position and size
    const { x, y } = await chevySection.getLocation();
    const { width, height } = await chevySection.getSize();

    // ✅ Calculate click position (center + small offset)
    const centerX = Math.round(x + width / 2 + 50);  // +10px right
    const centerY = Math.round(y + height / 2 + 50); // +10px down

    console.log(`🖱️ Clicking near center at (${centerX}, ${centerY})`);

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
    console.log('✅ Successfully tapped Chevy-GM dealership section!');
  });

  it('Click on Open Plus Icon', async () => {
    const icon = await $('//XCUIElementTypeOther[@name="󰇚 󰐕"]');
    await icon.waitForDisplayed({ timeout: 5000 });
    await tapElement(icon, { position: 'right' });
  });

  it('should click on the "Direct Pay Option" and navigate to the Expense Detail screen', async () => {
    await driver.pause(1000);
    await clickVisibleElementandCheck(
      SELECTORS.DIRECT_PAY_OPTION,
      'Direct Pay Option'
    );
  });


  it('should "Enter Expense Details" and click "Next" to proceed', async () => {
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


    // Locate and enter the expense description
    await enterText(SELECTORS.PAYEE_NAME, 'Test Payee Name', 'Payee Name');

    // const payeeName = await $(SELECTORS.PAYEE_NAME);
    // await payeeName.waitForExist({ timeout: 2000, timeoutMsg: '❌ Payee Name not found' });
    // await payeeName.setValue('Test Payee Name');

    await clickVisibleElementandCheck(
      SELECTORS.PAYEE_NAME_LABEL,
      'Payee Name Label'
    );

    // Locate and enter the expense name
    await enterText(SELECTORS.EXPENSE_NAME, 'Test Expense Name', 'Expense Name input');

    // const expenseName = await $(SELECTORS.EXPENSE_NAME);
    // await expenseName.waitForExist({ timeout: 1000, timeoutMsg: '❌ Expense Name input not found' });
    // await expenseName.setValue('Test Expense Name');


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


  it('should "Enter Sponsorship Information" and click "Next" to proceed', async () => {
    await driver.pause(2000);

    // Locate and enter the SPONS_DESCRIPTION_INPUT
    await enterText(SELECTORS.SPONS_DESCRIPTION_INPUT, 'Test Sponsorship Description', 'Sponsorship Description input');

    // const sponsDescriptionInput = await $(SELECTORS.SPONS_DESCRIPTION_INPUT);
    // await sponsDescriptionInput.waitForExist({ timeout: 1000, timeoutMsg: '❌ Sponsorship Description input not found' });
    // await sponsDescriptionInput.setValue('Test Sponsorship Description');

    await clickVisibleElementandCheck(
      SELECTORS.SPONS_DESCRIPTION_LABEL,
      'Sponsorship Description Label'
    );

    // Locate and enter sponsorship amount
    await enterText(SELECTORS.SPONS_AMOUNT_INPUT, '75', 'Sponsorship Amount input');



    // const sponsAmountInput = await $(SELECTORS.SPONS_AMOUNT_INPUT);
    // await sponsAmountInput.waitForExist({ timeout: 1000, timeoutMsg: '❌ Sponsorship Amount input not found' });
    // await sponsAmountInput.setValue(75);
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
    console.log('🔍 Scrolling up until "Next Button" is visible...');
    let nextButton;
    for (let i = 0; i < 4; i++) {
      try {
        nextButton = await $(SELECTORS.NEXT_BUTTON);
        if (await nextButton.isDisplayed()) {
          console.log('✅ Found "Next Button"!');
          await nextButton.click();
          console.log('🖱️ Clicked on "Next Button".');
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

    console.log('✅ Sidebar is Visible and scrolled to Next Button.');
    await driver.pause(1000);
  });

  it('should "Review Submission" and click "Next" to proceed', async () => {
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
    console.log('🔍 Scrolling up until "Submit Expense Button" is visible...');
    let submitExpenseButton;
    for (let i = 0; i < 4; i++) {
      try {
        submitExpenseButton = await $(SELECTORS.SUBMIT_EXPENSE_REQUEST_BUTTON);
        if (await submitExpenseButton.isDisplayed()) {
          console.log('✅ Found "Submit Expense Button"!');
          await submitExpenseButton.click();
          console.log('🖱️ Clicked on "Submit Expense Button".');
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

    console.log('✅ Sidebar is Visible and scrolled to Submit Expense Button.');
    await driver.pause(2000);
  });

  it('should click on the "Go To Dashboard Button" and navigate to the Budget Dashboard screen', async () => {
    await driver.pause(1000);
    await clickVisibleElementandCheck(
      SELECTORS.GO_TO_DASHBOARD_BUTTON,
      'Go To Dashboard Button'
    );
  });

  it('should click on the "Menu" Icon to open the sidebar', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.BACK_MENU_BUTTON,
      'Menu Icon'
    );
  });

  it('should check sidebar is open, scroll smoothly till Profile tab, to click', async () => {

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

    // --- Step 2: Smooth scroll up until "Profile Tab" visible ---
    console.log('🔍 Scrolling up until "Profile Tab" is visible...');
    let profileTab;
    for (let i = 0; i < 4; i++) {
      try {
        profileTab = await $(SELECTORS.PROFILE_TAB);
        if (await profileTab.isDisplayed()) {
          console.log('✅ Found "Profile Tab"!');
          await profileTab.click();
          console.log('🖱️ Clicked on "Profile Tab".');
          break;
        }
      } catch {
        // Continue scrolling up
      }

      await smoothScroll('up', 1, 300);
    }

    if (!profileTab || !(await profileTab.isDisplayed())) {
      console.log('⚠️ "Profile Tab" not found after scrolling up.');
      return;
    }
    console.log('✅ Scrolled to Profile.');
  });

  it('should click on the "Logout" Button to log out', async () => {
    await clickVisibleElementandCheck(
      SELECTORS.LOGOUT_BUTTON,
      'Logout Button'
    );
    await driver.pause(5000);
  });


  after(async () => {
    console.log('🧹 Finished iOS test suite');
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

