import homePage from '../../pages/HomePage';
import recallsPage from '../../pages/RecallsPage';
import { ensureLoggedIn } from '../../flows/authFlow';
import { getCredentials, RECALL_TEST_VIN } from '../../data/testData';

/**
 * Recalls (VIN safety-recall lookup) flow — migrated from the legacy `home_flow.js`.
 *
 * Navigates in once (in `before`) via the Home quick action, then verifies the
 * lookup form renders and that a known VIN surfaces an open recall. Returns to
 * Home in `after`.
 *
 * Tags: @Regression
 */
describe('Recalls', () => {
  const { username, password } = getCredentials();

  before(async () => {
    await ensureLoggedIn(username, password);
    await homePage.openRecalls();
    await recallsPage.waitUntilLoaded();
  });

  after(async () => {
    await recallsPage.goBack();
  });

  it('shows the VIN lookup form', async () => {
    await recallsPage.verifyLoaded();
  });

  it('finds an open recall for a known VIN', async () => {
    await recallsPage.lookUpVin(RECALL_TEST_VIN);
    await recallsPage.verifyRecallFound();
  });
});
