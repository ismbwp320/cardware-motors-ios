import { WEB_SELECTORS, WEB_CONSTANTS } from '../../../constants/constants.js';
export class ReimbursementPage {
  constructor(page) {
    this.page = page;
  }

  async selectReimbursementOption() {
    await this.page.getByTestId(WEB_SELECTORS.SELECT_REIMBURSEMENT_OPTION).click();
  }

  async fillExpenseDetails() {
    await this.page.getByText(WEB_SELECTORS.SELECT_DEALERSHIP_ADDRESS).nth(1).click();
    await this.page.waitForTimeout(3000);
    await this.page.getByTestId(WEB_SELECTORS.SELECT_DEALERSHIP_ADDRESS_YOGI).click();
    await this.page.waitForTimeout(3000);
    await this.page.getByTestId(WEB_SELECTORS.EXPENSE_NAME).fill(WEB_CONSTANTS.EXPENSE_NAME);
    await this.page.locator('div').filter({ hasText: /^$/ }).first().click();
    await this.page.getByRole('textbox', { name: WEB_SELECTORS.EXPENSE_DESCRIPTION }).fill(WEB_CONSTANTS.EXPENSE_DESCRIPTION);
    await this.page.locator('div').filter({ hasText: /^Save$/ }).first().click();
    await this.page.waitForTimeout(2000);
    await this.page.getByTestId(WEB_SELECTORS.CHOOSE_CATEGORY).click();
    await this.page.waitForTimeout(3000);
    await this.page.getByTestId(WEB_SELECTORS.SELECT_CATEGORY).click();
    await this.page.getByTestId(WEB_SELECTORS.NEXT_BUTTON).click();
  }

  async addAttachments() {
    await this.page.getByTestId(WEB_SELECTORS.INVOICE_NUMBER).fill(WEB_CONSTANTS.INVOICE_NUMBER);
    await this.page.getByTestId(WEB_SELECTORS.TOTAL_EXPENSE_AMOUNT).fill(WEB_CONSTANTS.TOTAL_EXPENSE_AMOUNT);
    await this.page.getByTestId(WEB_SELECTORS.EXCEPTION_TYPE).click();
    await this.page.waitForTimeout(3000);
    await this.page.getByTestId(WEB_SELECTORS.EXCEPTION_TYPE_OPTION).click();
  }

  async saveAndResumeDraft() {
    await this.page.getByTestId(WEB_SELECTORS.SAVE_AS_DRAFT_BTN).click();
    await this.page.waitForTimeout(5000);
    await this.page.getByTestId(WEB_SELECTORS.DRAFTS_TAB).click();
    await this.page.getByTestId(WEB_SELECTORS.DRAFT_CARD).first().click();
    await this.page.getByTestId(WEB_SELECTORS.NEXT_BUTTON).click();
    await this.page.getByTestId(WEB_SELECTORS.NEXT_BUTTON).click();
  }

  async submitReimbursement() {
    await this.page.getByTestId(WEB_SELECTORS.SUBMITTER_NAME).fill(WEB_CONSTANTS.SUBMITTER_NAME);
    await this.page.getByText(WEB_SELECTORS.TAP_KEY).click();
    await this.page.waitForTimeout(1000);
    await this.page.locator(WEB_SELECTORS.SIGN_HERE).click({ position: { x: 269, y: 93 } });
    await this.page.waitForTimeout(1000);
    await this.page.getByRole('button', { name: WEB_SELECTORS.SAVE_BUTTON }).click();
    await this.page.waitForTimeout(1000);
    await this.page.getByTestId(WEB_SELECTORS.SUBMIT_EXPENSE_REQUEST_BUTTON).click();
    await this.page.getByTestId(WEB_SELECTORS.GO_TO_DASHBOARD_BUTTON).click();
  }
}
