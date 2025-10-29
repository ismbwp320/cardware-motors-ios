import { WEB_SELECTORS, WEB_CONSTANTS } from '../../../constants/constants.js';

export class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto(WEB_SELECTORS.PAGE_URL);
  }

  async login() {
    await this.page.getByTestId(WEB_SELECTORS.MENU_ICON).click();
    await this.page.getByTestId(WEB_SELECTORS.LOGIN_LINK).click();
    await this.page.getByTestId(WEB_SELECTORS.LOGIN_EMAIL_INPUT).fill(WEB_CONSTANTS.LOGIN_EMAIL);
    await this.page.getByTestId(WEB_SELECTORS.LOGIN_PASSWORD_INPUT).fill(WEB_CONSTANTS.LOGIN_PASSWORD);
    await this.page.getByTestId(WEB_SELECTORS.LOGIN_SUBMIT_BUTTON).click();
    await this.page.waitForTimeout(5000);
  }

  async logout() {
    await this.page.getByTestId(WEB_SELECTORS.BACK_MENU_ICON).click();
    await this.page.getByText(WEB_SELECTORS.PROFILE_TAB).click();
    await this.page.getByTestId(WEB_SELECTORS.LOGOUT_BUTTON).click();
  }
}
