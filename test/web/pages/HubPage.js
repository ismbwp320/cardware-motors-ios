import { WEB_SELECTORS } from '../../../constants/constants.js';
export class HubPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToHub() {
    await this.page.getByTestId(WEB_SELECTORS.MENU_ICON).click();
    await this.page.getByText('').click();
    await this.page.getByTestId(WEB_SELECTORS.HUB_DEV).click();
  }
}
