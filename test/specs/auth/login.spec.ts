import loginPage from '../../pages/LoginPage';
import homePage from '../../pages/HomePage';
import { getCredentials } from '../../data/testData';

/**
 * Login with valid credentials and verify Home screen.
 *
 * The test reads as a business flow — all implementation detail lives in the
 * page objects, helpers, and selectors.
 */
describe('Authentication', () => {
  const { username, password } = getCredentials();

  before(async () => {
    // Launch app + ensure the Login screen is ready.
    await loginPage.open();
  });

  it('logs in with valid credentials and lands on the Home screen', async () => {
    await loginPage.login(username, password);
    await homePage.verifyHomeScreen();
  });
});
