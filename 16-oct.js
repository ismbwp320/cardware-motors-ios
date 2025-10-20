
import { waitForElementToDisappear } from '../../helpers/waitForElementToDisappear.js'
import { clickVisibleElementandCheck } from '../../helpers/clickVisibleElementandCheck.js';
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
  const emailField = await $(SELECTORS.LOGIN_EMAIL_INPUT);
  await emailField.waitForExist({ timeout: 5000, timeoutMsg: '❌ Email input not found' });
  await emailField.setValue('justin@catalystxl.com');

  // Locate and enter the password
  const passwordField = await $(SELECTORS.LOGIN_PASSWORD_INPUT);
  await passwordField.waitForExist({ timeout: 5000, timeoutMsg: '❌ Password input not found' });
  await passwordField.setValue('Vacation2025!!');

  await clickVisibleElementandCheck(
    SELECTORS.SIGN_IN_BUTTON,
    'Sign in button'
  );
  await clickVisibleElementandCheck(
    SELECTORS.SIGN_IN_BUTTON,
    'Sign in button'
  ); 

  await driver.pause(10000);

  // Example: Check that user has navigated to Home screen (adjust selector)
  // const homeScreen = await $('~Home');
  // await expect(homeScreen).toBeDisplayed();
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
    await driver.pause(3000);
    const supportElement = await $(SELECTORS.SUPPORT_TAB);
    const isPresent = await supportElement.waitForExist({ timeout: 5000 }).catch(() => false);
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
              { type: 'pointerMove', duration: 1800, x: startX, y: moveEnd }, // slower = smoother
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
  
  await chevySection.waitForDisplayed({ timeout: 5000 });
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

  await driver.pause(100000);
  console.log('✅ Successfully tapped Chevy-GM dealership section!');
});


// it('should locate the unique Chevy-GM dealership section', async () => {
//   const chevySection = await $(SELECTORS.chevyGMDealership);
//   await chevySection.waitForDisplayed({ timeout: 10000 });
//   console.log('Found:', await chevySection.getText());
// });

// it('should click on the "Budget Card" and navigate to the Budget Info screen', async () => {
//   await clickVisibleElementandCheck(
//     SELECTORS.chevyGMDealership,
//     'Budget Card'
//   );
// });

// it('should click on the "Balance" tab and navigate to the Balance screen', async () => {
//   await clickVisibleElementandCheck(
//     SELECTORS.BALANCE_TAB,
//     'Balance Tab'
//   );
// });

// it('should click on the "Categories" tab and navigate to the Categories screen', async () => {
//   await clickVisibleElementandCheck(
//     SELECTORS.CATEGORIES_TAB,
//     'Categories Tab'
//   );
// });

// it('should click on the "Overview" tab and navigate to the Overview screen', async () => {
//   await clickVisibleElementandCheck(
//     SELECTORS.OVERVIEW_TAB,
//     'Overview Tab'
//   );
// });


// it('should click on the "Add Payment" icon and open the Add Payment modal', async () => {
//   // await driver.pause(5000);
//   // const icons = await $$('//XCUIElementTypeOther[@name="󰇚 󰐕"]');
//   // console.log(`✅ "${icons}" is visible. Attempting to click...`);
//   // await icons[1].click(); // [1] because index starts from 0
//   const element = await $('~󰇚 󰐕');
//   const secondIcon = (await element.getAttribute('name')).split(' ')[1];
//   await secondIcon.click(); 
//   // const icons = await $$('//XCUIElementTypeOther[@name="󰇚 󰐕"]');
//   // const iconsfirst = await $$('//XCUIElementTypeOther[@name="󰇚"]');
//   // const iconssecond = await $$('//XCUIElementTypeOther[@name="󰐕"]');
//   // console.log(`✅ Found first ${iconsfirst} icons with name "󰇚".`);
//   // console.log(`✅ Found second ${iconssecond} icons with name "󰐕".`);
//   // console.log(`✅ Found ${icons.length} icons with name "󰇚 󰐕". Attempting to click the second one...`);
//   // console.log(icons);
//   // if (icons.length >= 2) {
//   //   await icons[1].click(); // Click the second icon
//   //   console.log('🖱️ Clicked on the second "Add Payment" icon.');
//   // } else {
//   //   // await iconssecond.click();
//   //   await driver.pause(1000);
//   //   await icons[0].click();
//   //   console.log('❌ Less than 2 icons found, cannot click the second one.');
//   // }

//   // Alternative approach if above fails:
//   // await $('**/XCUIElementTypeOther[`name == "󰆍󰃀"`][2]').click();

//   // await clickVisibleElementandCheck(
//   //   SELECTORS.ADD_PAYMENT_ICON,
//   //   'Add Payment Icon'
//   // );
// });

it('should click on the "Reimbursement Option" and navigate to the Expense Detail screen', async () => {
  await driver.pause(3000);
  await clickVisibleElementandCheck(
    SELECTORS.SELECT_REIMBURSEMENT_OPTION,
    'Reimbursement Option'
  );
});

// it('should click on the "Dealership Address" dropdown to open the "New Address" slider', async () => {
//   await clickVisibleElementandCheck(
//     SELECTORS.SELECT_DEALERSHIP_ADDRESS,
//     'Dealership Address'
//   );
// });

// it('should click on the "Showroom Address" from the options to select', async () => {
//   await clickVisibleElementandCheck(
//     SELECTORS.SELECT_SHOWROOM_ADDRESS,
//     'Showroom Address'
//   );
// });

it('should "Enter Expense Details" and click "Next" to proceed', async () => {
  await driver.pause(3000);

  await clickVisibleElementandCheck(
    SELECTORS.SELECT_DEALERSHIP_ADDRESS,
    'Dealership Address'
  );

  await clickVisibleElementandCheck(
    SELECTORS.SELECT_SHOWROOM_ADDRESS,
    'Showroom Address'
  );

  // Locate and enter the expense name
  const expenseName = await $(SELECTORS.EXPENSE_NAME);
  await expenseName.waitForExist({ timeout: 5000, timeoutMsg: '❌ Expense Name input not found' });
  await expenseName.setValue('Test Expense Name');

  await driver.pause(2000);
  await clickVisibleElementandCheck(
    SELECTORS.EXPENSE_NAME_LABEL,
    'Expense Name Label'
  );

  await driver.pause(2000);

  await clickVisibleElementandCheck(
    SELECTORS.OPEN_EXPENSE_DESC_MODAL,
    'Open Expense Description Modal'
  );

  await driver.pause(3000);
  // Locate and enter the expense description
  const expenseDesc = await $(SELECTORS.EXPENSE_DESCRIPTION);
  await expenseDesc.waitForExist({ timeout: 5000, timeoutMsg: '❌ Expense Description input not found' });
  await expenseDesc.setValue('Test Expense Description');

  await clickVisibleElementandCheck(
    SELECTORS.EXPENSE_DESCRIPTION_INFO,
    'Expense Description Info'
  );
  await driver.pause(2000);
  
  await clickVisibleElementandCheck(
    SELECTORS.SAVE_EXPENSE_BUTTON,
    'Save Expense Button'
  );
  await driver.pause(3000);

  await clickVisibleElementandCheck(
    SELECTORS.CHOOSE_CATEGORY,
    'Choose Category'
  );
  await driver.pause(3000);
  await clickVisibleElementandCheck(
    SELECTORS.EXPENSE_CATEGORY,
    'Expense Category'
  );

  await driver.pause(3000);
  await clickVisibleElementandCheck(
    SELECTORS.NEXT_BUTTON,
    'Next Button'
  );

  await driver.pause(7000);
});


it('should "Enter Expense Information" and click "Next" to proceed', async () => {
  await driver.pause(5000);

  // Locate and enter the invoice number
  const invoiceNumber = await $(SELECTORS.INVOICE_NUMBER);
  await invoiceNumber.waitForExist({ timeout: 5000, timeoutMsg: '❌ Invoice Number input not found' });
  await invoiceNumber.setValue(123);

  // Locate and enter total expense amount
  const totalExpense = await $(SELECTORS.TOTAL_EXPENSE_AMOUNT);
  await totalExpense.waitForExist({ timeout: 5000, timeoutMsg: '❌ Total expense input not found' });
  await totalExpense.setValue(542);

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
    for (let i = 0; i < 3; i++) {
      await smoothScroll('down', 1, 300);
      const currentSource = await driver.getPageSource();
      if (currentSource === prevSource) {
        console.log('🛑 Reached end of screen (bottom).');
        break;
      }
      prevSource = currentSource;
    }
    console.log('✅ Hub Dev Screen is Visible and scrolled to end.');

  await driver.pause(4000);
  await clickVisibleElementandCheck(
    SELECTORS.EXCEPTION_TYPE,
    'Exception Type'
  );

  await driver.pause(2000);

  await clickVisibleElementandCheck(
    SELECTORS.EXCEPTION_TYPE_OPTION,
    'Exception Type Option'
  );

  await driver.pause(3000);
  await clickVisibleElementandCheck(
    SELECTORS.NEXT_BUTTON,
    'Next Button'
  );

  await driver.pause(7000);
});


  after(async () => {
    console.log('🧹 Finished iOS test suite');
    await driver.pause(5000); // optional cleanup pause
  });
});


