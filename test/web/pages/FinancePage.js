import { WEB_SELECTORS } from '../../../constants/constants.js';

export class FinancePage {
  constructor(page) {
    this.page = page;
  }

  async openFinanceTab() {
    await this.page.getByTestId(WEB_SELECTORS.MENU_ICON).click();
    await this.page.getByText(WEB_SELECTORS.FINANCE_TAB).click();
  }

  async selectDealership() {
    await this.page.waitForTimeout(3000);
    await this.page.getByTestId(WEB_SELECTORS.CHEVY_GM_DEALERSHIP).click();
  }

  async openAddPayment() {
    await this.page.getByTestId(WEB_SELECTORS.ADD_PAYMENT_ICON).click();
  }
}
