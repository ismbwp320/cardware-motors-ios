import homePage from '../../pages/HomePage';
import vehicleDetailsPage from '../../pages/VehicleDetailsPage';
import { ensureLoggedIn } from '../../flows/authFlow';
import { getCredentials } from '../../data/testData';

/**
 * Vehicle Details flow — migrated from the legacy `home_flow.js`.
 *
 * Navigates in once (in `before`) by opening a Featured Inventory card, then
 * verifies the screen renders, the in-page tabs switch, and the share sheet can
 * be presented and dismissed. Returns to Home in `after`.
 *
 * Tags: @Regression
 */
describe('Vehicle details', () => {
  const { username, password } = getCredentials();

  before(async () => {
    await ensureLoggedIn(username, password);
    await homePage.openFeaturedVehicle();
    await vehicleDetailsPage.waitUntilLoaded();
  });

  after(async () => {
    await vehicleDetailsPage.goBack();
  });

  it('opens a featured vehicle and shows its details', async () => {
    await vehicleDetailsPage.verifyLoaded();
  });

  it('switches between the Ask and Details tabs', async () => {
    await vehicleDetailsPage.openAskTab();
    await vehicleDetailsPage.openDetailsTab();
    // Switching tabs is in-page — we should still be on the vehicle screen.
    await vehicleDetailsPage.verifyLoaded();
  });

  it('presents and dismisses the share sheet', async () => {
    await vehicleDetailsPage.isVisibleShareButton();
    await vehicleDetailsPage.shareAndDismiss();
    await vehicleDetailsPage.isDisplayed();
  });
});
