import { WEB_SELECTORS, WEB_CONSTANTS } from '../../../constants/constants.js';

export class DirectPayPage {
  constructor(page) {
    this.page = page;
  }

  async selectDirectPayOption() {
      await this.page.getByTestId(WEB_SELECTORS.DIRECT_PAY_OPTION).click();
 }

  async fillExpenseDetails() {
    await this.page.getByTestId(WEB_SELECTORS.SELECT_DEALERSHIP_ADDRESS).click();
    await this.page.waitForTimeout(3000);
    await this.page.getByTestId(WEB_SELECTORS.SELECT_DEALERSHIP_ADDRESS_YOGI).click();
    await this.page.waitForTimeout(3000);
    await this.page.getByTestId(WEB_SELECTORS.PAYEE_NAME).fill(WEB_CONSTANTS.PAYEE_NAME);
    await this.page.getByTestId(WEB_SELECTORS.EXPENSE_NAME).fill(WEB_CONSTANTS.EXPENSE_NAME);
    await this.page.getByTestId(WEB_SELECTORS.CHOOSE_CATEGORY).click();
    await this.page.waitForTimeout(3000);
    await this.page.getByTestId(WEB_SELECTORS.SELECT_CATEGORY).click();
    await this.page.waitForTimeout(3000);
    await this.page.getByTestId(WEB_SELECTORS.NEXT_BUTTON).click();
  }

  async fillSponsorshipInformation() {
    await this.page.getByTestId(WEB_SELECTORS.SPONS_DESCRIPTION_INPUT).fill(WEB_CONSTANTS.SPONS_DESCRIPTION);
    await this.page.getByTestId(WEB_SELECTORS.TOTAL_EXPENSE_AMOUNT).fill(WEB_CONSTANTS.TOTAL_EXPENSE_AMOUNT);
  }

  async saveAndResumeDraft() {
    await this.page.getByTestId(WEB_SELECTORS.SAVE_AS_DRAFT_BTN).click();
    await this.page.waitForTimeout(5000);
    await this.page.getByTestId(WEB_SELECTORS.DRAFTS_TAB).click();
    await this.page.getByTestId(WEB_SELECTORS.DRAFT_CARD).first().click();
    await this.page.waitForTimeout(2000);
    await this.page.getByTestId(WEB_SELECTORS.NEXT_BUTTON).click();
    await this.page.waitForTimeout(2000);
    await this.page.getByTestId(WEB_SELECTORS.NEXT_BUTTON).click();
    await this.page.waitForTimeout(2000);
  }

  async submitDirectPay() {
    await this.page.getByTestId(WEB_SELECTORS.SUBMIT_EXPENSE_REQUEST_BUTTON).click();
    await this.page.getByTestId(WEB_SELECTORS.GO_TO_DASHBOARD_BUTTON).click();
  }
}
