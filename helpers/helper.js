import { SELECTORS } from "../constants/constants";
import { clickVisibleElementandCheck } from "./clickVisibleElementandCheck";

export async function checkIfLoggedIn() {
  try {
    await clickVisibleElementandCheck(
          SELECTORS.BACK_MENU_BUTTON,
          'Back Menu Button'
        );
    // Try to locate an element that is only visible when logged in, e.g., Profile tab or Logout button
    // const profileTab = await $(SELECTORS.PROFILE_TAB);
    await clickVisibleElementandCheck(SELECTORS.PROFILE_TAB, 'Profile Tab');
    return true;
  } catch {
    return false;
  }
}

export async function logoutUser() {
   await clickVisibleElementandCheck(
        SELECTORS.LOGOUT_BUTTON,
        'Logout Button'
      );
      await driver.pause(5000);
}