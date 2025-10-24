export const SELECTORS = {
  SPLASH_SCREEN : '//XCUIElementTypeImage[@name="Splashscreen"]',
  LOADING_CONTENT: '//XCUIElementTypeStaticText[@label="Loading Content. Please Wait ..."]',
  LOADING_CHANNEL_DATA: '//XCUIElementTypeStaticText[@label="Loading Channel Data"]',
  MENU_ICON: '~',
  LOGIN_LINK: '~Have an account ? Log in',
  FORGOT_PASSWORD_LINK: '~forgot_password_link',
  SIGN_IN_LINK: '~sign_in_link',
  SIGN_IN_CLOSE_ICON: '~close_button',
  GET_STARTED_BUTTON: '~Get Started',
  LOGIN_EMAIL_INPUT: `-ios predicate string:type == 'XCUIElementTypeTextField' AND value == 'Enter your email address'`,
  LOGIN_PASSWORD_INPUT: `-ios predicate string:type == 'XCUIElementTypeSecureTextField' AND value == 'Enter your password'`,
  SIGN_IN_BUTTON: '-ios class chain:**/XCUIElementTypeButton[`name == "Sign in "`]',
  HUBS_TAB: '~ Hubs',
  DEV_HUB_TAB: '~720 Hub Dev ',
  DEV_HUB_SCREEN_INDICATOR: '~Image Card Module',
  SUPPORT_TAB: '~Support',
  FINANCE_TAB:'~Finance',
  FINANCE_SCREEN_INDICATOR: '~budget_image_background',
  CHEVY_GM_DEALERSHIP: '//XCUIElementTypeOther[contains(@name, "budget-title-Chevy-GM")]',
  OVERVIEW_TAB: '~󰕮 Overview',
  BALANCE_TAB: '~󰞯 Balance',
  CATEGORIES_TAB: '~󰄫 Categories',
  ADD_PAYMENT_ICON: '(//XCUIElementTypeStaticText[@name="Chevy-GM"]/following::XCUIElementTypeOther[@name="󰇚 󰐕"])[2]',
  SELECT_REIMBURSEMENT_OPTION: '~ Reimbursement Submit expenses for company reimbursement ',
  SELECT_DEALERSHIP_ADDRESS: `-ios class chain:**/XCUIElementTypeOther[\`name CONTAINS "Select Dealership Address"\`]`,
  SELECT_SHOWROOM_ADDRESS: '//XCUIElementTypeOther[contains(@name, "showroom 1 addr")]',
  EXPENSE_NAME: '//XCUIElementTypeTextField[@value="Expense Name"]',
  EXPENSE_NAME_LABEL: '//XCUIElementTypeStaticText[@name="Expense Name"]',
  EXPENSE_DATE_LABEL: '//XCUIElementTypeStaticText[@name="Expense Date"]',
  EXPENSE_DATE_MODAL: 'XCUIElementTypePickerWheel',
  Date_CONFIRM_BUTTON: '~Confirm',
  Date_CANCEL_BUTTON: '~Cancel',
  OPEN_EXPENSE_DESC_MODAL: `-ios class chain:**/XCUIElementTypeOther[\`name == ""\`]`,
  EXPENSE_DESCRIPTION: `-ios class chain:**/XCUIElementTypeTextView[\`name == "Enter expense description..."\`]`,
  EXPENSE_DESCRIPTION_INFO: '~Please provide a detailed description of the expense.',
  SAVE_EXPENSE_BUTTON: `-ios class chain:**/XCUIElementTypeOther[\`name == "Save"\`]`,
  CHOOSE_CATEGORY: '~Choose Category ',
  EXPENSE_CATEGORY: '//XCUIElementTypeOther[contains(@name, "Auto shows")]',
  BACK_BUTTON: '~Back',
  SAVE_DRAFT_BUTTON: '~Save Draft',
  DRAFTS_TAB: '~Drafts',
  RIMB_DRAFT_CARD: '-ios predicate string:type == "XCUIElementTypeOther" AND name CONTAINS "Reimbursement"',
  DIR_DRAFT_CARD: '-ios predicate string:name CONTAINS "Direct Pay"',
  SAVE_AS_DRAFT_BUTTON: '~Save as draft',
  NEXT_BUTTON: '~Next',
  INVOICE_NUMBER: '//XCUIElementTypeTextField[@value="Enter invoice number"]',
  TOTAL_EXPENSE_AMOUNT: '//XCUIElementTypeTextField[@value="Amount"]',
  EXCEPTION_TYPE: '~Select Exception Type ',
  EXCEPTION_TYPE_OPTION: '//XCUIElementTypeOther[contains(@name, "Dealer is Payee")]',
  SUBMITER_NAME: '//XCUIElementTypeTextField[@value="Enter Submitter Name"]',
  SUBMITER_NAME_LABEL: '//XCUIElementTypeStaticText[@name="Submitter Full Name"]',
  TAP_KEY: `//XCUIElementTypeOther[@name="Tap to sign"]`,
  SIGN_HERE: `//XCUIElementTypeOther[contains(@name, "Sign to Submit")]`,
  SAVE_BUTTON: '//XCUIElementTypeButton[@label="Save"]',
  SUBMIT_EXPENSE_REQUEST_BUTTON: '//XCUIElementTypeButton[@label=" Submit Expense Request"]',
  GO_TO_DASHBOARD_BUTTON: '~Go to Dashboard',
  DIRECT_PAY_OPTION: '~ Direct Pay Company pays vendor directly ',
  PAYEE_NAME: '//XCUIElementTypeTextField[@value="Enter name of payee"]',
  PAYEE_NAME_LABEL: '//XCUIElementTypeStaticText[@label="Name of Payee"]',
  EXPENSE_NAME_LABEL: '//XCUIElementTypeStaticText[@label="Expense Name"]',
  SPONS_DESCRIPTION_INPUT: '~Enter description of sponsorship',
  SPONS_DESCRIPTION_LABEL: '//XCUIElementTypeStaticText[@label="Description of Sponsorship"]',
  SPONS_AMOUNT_INPUT: '//XCUIElementTypeTextField[@value="Enter amount of sponsorship"]',
  SPONS_AMOUNT_LABEL: '//XCUIElementTypeStaticText[@label="Amount of Sponsorship"]',
  PROFILE_TAB: '~Profile',
  LOGOUT_BUTTON: '~profile-logout-button',
  BACK_MENU_BUTTON: '//XCUIElementTypeButton[@name="" or @label=""]',
  NOTIFICATIONS_TAB: '-ios predicate string:name == "Notifications" AND type == "XCUIElementTypeOther"',
  SYSTEM_ALERT: '-ios predicate string:name CONTAINS "System alert"',
  CONNECT_TAB: '~Connect',
};

 


export const CONSTANTS = {
  LOGIN_EMAIL: 'justin@catalystxl.com',
  LOGIN_PASSWORD: 'Vacation2025!!',
  EXPENSE_NAME: 'Expense Name test',
  EXPENSE_DESCRIPTION: 'Expense Description test',
  INVOICE_NUMBER: 'INV-1004',
  TOTAL_EXPENSE_AMOUNT: '34',
  SUBMITTER_NAME: 'Automation SQA',
  PAYEE_NAME: 'Payee test',
  SPONS_DESCRIPTION: 'Sponsorship test',
  SPONS_AMOUNT: '8',
  };


// function getTodayDate() {
//   const date = new Date();
//   const month = String(date.getMonth() + 1).padStart(2, '0');
//   const day = String(date.getDate()).padStart(2, '0');
//   const year = date.getFullYear();
//   return `${month}-${day}-${year}`;
// }

// const today = getTodayDate();