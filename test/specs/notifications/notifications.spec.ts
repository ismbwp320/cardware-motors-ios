import homePage from '../../pages/HomePage';
import notificationsPage from '../../pages/NotificationsPage';
import { ensureLoggedIn } from '../../flows/authFlow';
import { getCredentials } from '../../data/testData';

/**
 * Notifications flow — migrated from the legacy `home_flow.js`.
 *
 * Navigates in once (in `before`) via the Home quick action, then each test
 * verifies one concern: the list renders, and a notification can be opened and
 * closed. Returns to Home in `after` so the app is left in a known state.
 *
 * Tags: @Regression
 */
describe('Notifications', () => {
  const { username, password } = getCredentials();

  before(async () => {
    await ensureLoggedIn(username, password);
    await homePage.openNotifications();
    await notificationsPage.waitUntilLoaded();
  });

  after(async () => {
    await notificationsPage.goBack();
  });

  it('shows the notifications list', async () => {
    await notificationsPage.verifyLoaded();
  });

  it('opens a notification and returns to the list', async () => {
    await notificationsPage.openFirstNotification();
    await notificationsPage.closeDetail();
    await notificationsPage.verifyLoaded();
  });
});
