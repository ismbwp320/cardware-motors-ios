import { test } from '@playwright/test';
import { LoginPage } from './pages/LoginPage.js';
import { HubPage } from './pages/HubPage.js';
import { FinancePage } from './pages/FinancePage.js';
import { ReimbursementPage } from './pages/ReimbursementPage.js';
import { DirectPayPage } from './pages/DirectPayPage.js';

test.describe('Finance Flow', () => {
  // Declare variables for pages and components
  let page, login, hub, finance, reimbursement, directPay;

  // ---------------------- SETUP ----------------------
  test.beforeAll(async ({ browser }) => {
    // Create a new browser context and page instance
    const context = await browser.newContext();
    page = await context.newPage();

    // Initialize all page objects
    login = new LoginPage(page);
    hub = new HubPage(page);
    finance = new FinancePage(page);
    reimbursement = new ReimbursementPage(page);
    directPay = new DirectPayPage(page);

    // Step 1: Navigate to the application login page
    await login.goto();

    // Step 2: Perform user login
    await login.login();

    // Step 3: Navigate to the Hub section after successful login
    await hub.navigateToHub();

    // Step 4: Open the Finance tab from Hub
    await finance.openFinanceTab();

    // Step 5: Select a dealership to begin payment process
    await finance.selectDealership();
  });

  // ---------------------- TEST CASE #1 ----------------------
  test('Reimbursement Flow', async () => {
    // Objective: Verify that a user can complete the reimbursement payment flow successfully.

    // Step 1: Open "Add Payment" modal in Finance section
    await finance.openAddPayment();

    // Step 2: Choose the "Reimbursement" payment type
    await reimbursement.selectReimbursementOption();

    // Step 3: Fill in expense details for the reimbursement
    await reimbursement.fillExpenseDetails();

    // Step 4: Upload required attachments (e.g., receipts, invoices)
    await reimbursement.addAttachments();

    // Step 5: Save the reimbursement as a draft and resume later
    await reimbursement.saveAndResumeDraft();

    // Step 6: Submit the reimbursement for approval
    await reimbursement.submitReimbursement();
  });

  // ---------------------- TEST CASE #2 ----------------------
  test('Direct Pay Flow', async () => {
    // Objective: Validate that a user can complete the direct pay flow successfully.

    // Step 1: Re-select the dealership (ensures state consistency between tests)
    await finance.selectDealership();

    // Step 2: Open "Add Payment" modal in Finance section
    await finance.openAddPayment();

    // Step 3: Choose the "Direct Pay" payment type
    await directPay.selectDirectPayOption();

    // Step 4: Fill in expense details for direct payment
    await directPay.fillExpenseDetails();

    // Step 5: Enter sponsorship information (if applicable)
    await directPay.fillSponsorshipInformation();

    // Step 6: Save the direct pay form as a draft and resume later
    await directPay.saveAndResumeDraft();

    // Step 7: Submit the direct pay request for approval
    await directPay.submitDirectPay();
  });

  // ---------------------- CLEANUP ----------------------
  test.afterAll(async () => {
    // Step 1: Log out from the application after all tests are completed
    await login.logout();
  });
});

