import { $, expect } from '@wdio/globals';
import { BasePage } from './BasePage';
import { selectors } from '../constants/selectors';
import { TIMEOUTS } from '../constants/timeouts';
import { scrollToElement } from '../helpers/gestures';

/**
 * Page object for the Home screen (the post-login landing screen).
 *
 * Exposes the screen's structure through `verify*` assertions and its
 * interactions through `open*` actions, so specs stay declarative and every
 * locator stays centralized in constants/selectors.ts.
 */
class HomePage extends BasePage {
  // --- Header ---
  private get menuButton() {
    return $(selectors.home.menuButton);
  }

  private get heroGreeting() {
    return $(selectors.home.heroGreeting);
  }

  private get backButton() {
    return $(selectors.tabBar.backButton);
  }

  private get signOutButton() {
    return $(selectors.home.signOutButton);
  }

  private get signOutConfirmButton() {
    return $(selectors.home.signOutConfirm);
  }



  // --- Drawer ---
  private get drawerHeader() {
    return $(selectors.drawer.header);
  }

  private get drawerClose() {
    return $(selectors.drawer.close);
  }

  private get drawerAiSearch() {
    return $(selectors.drawer.aiSearch);
  }

  private get drawerInventory() {
    return $(selectors.drawer.inventory);
  }

  private get drawerRecalls() {
    return $(selectors.drawer.recalls);
  }

  private get drawerNotifications() {
    return $(selectors.drawer.notifications);
  }



  // --- Quick Actions ---
  private get quickActionsTitle() {
    return $(selectors.home.quickActionsTitle);
  }

  private get notificationsAction() {
    return $(selectors.home.quickActions.notifications);
  }

  private get aiSearchAction() {
    return $(selectors.home.quickActions.aiSearch);
  }

  private get recallsAction() {
    return $(selectors.home.quickActions.recalls);
  }

  private get performanceAction() {
    return $(selectors.home.quickActions.performance);
  }



  // --- State ---
  /** Wait until the Home screen has finished loading after login. */
  async waitUntilLoaded(): Promise<void> {
    await this.waitForVisible(this.heroGreeting, 'Home hero greeting', TIMEOUTS.long);
  }

  /** Non-throwing check that the Home screen is showing. */
  async isDisplayed(options?: { timeout?: number }): Promise<boolean> {
    return this.isVisible(this.heroGreeting, options?.timeout);
  }

  // --- Assertions ---
  /**
   * Assert we successfully reached the Home screen. Verifies two independent,
   * reliable Home elements so a partial/blank render still fails clearly.
   */
  async verifyHomeScreen(): Promise<void> {
    await this.waitUntilLoaded();

    await expect(this.heroGreeting).toBeDisplayed({
      message: 'Home hero greeting should be visible after a successful login.',
    });
    await expect(this.quickActionsTitle).toBeDisplayed({
      message: 'Home "Quick Actions" section should be visible on the Home screen.',
    });
  }

  /** Assert the header shows the navigation (menu) button and the greeting. */
  async verifyHeader(): Promise<void> {
    await this.waitUntilLoaded();

    await expect(this.menuButton).toBeDisplayed({
      message: 'Home header should show the navigation (menu) button.',
    });
    await expect(this.heroGreeting).toBeDisplayed({
      message: 'Home header should show the greeting (e.g. "Good Afternoon, ...").',
    });
  }

  /** Assert the drawer is open and shows the correct options. */
  async verifyDrawer(): Promise<void> {
    await expect(this.drawerHeader).toBeDisplayed({
      message: 'The drawer header should be visible.',
    });
    await expect(this.drawerAiSearch).toBeDisplayed({
      message: 'The AI Search option in the drawer should be visible.',
    });
    await expect(this.drawerInventory).toBeDisplayed({
      message: 'The Inventory option in the drawer should be visible.',
    });
    await expect(this.drawerRecalls).toBeDisplayed({
      message: 'The Recalls option in the drawer should be visible.',
    });
    await expect(this.drawerNotifications).toBeDisplayed({
      message: 'The Notifications option in the drawer should be visible.',
    });
  }

  /** Assert the "Quick Actions" section and all four action cards are present. */
  async verifyQuickActions(): Promise<void> {
    await expect(this.quickActionsTitle).toBeDisplayed({
      message: 'The "Quick Actions" section title should be visible.',
    });
    await expect(this.notificationsAction).toBeDisplayed({
      message: 'The "Notifications" quick action should be visible.',
    });
    await expect(this.aiSearchAction).toBeDisplayed({
      message: 'The "AI Search" quick action should be visible.',
    });
    await expect(this.recallsAction).toBeDisplayed({
      message: 'The "Recalls" quick action should be visible.',
    });
    await expect(this.performanceAction).toBeDisplayed({
      message: 'The "My Performance" quick action should be visible.',
    });
  }


  /** Scroll the Featured Inventory section into view and assert it's present. */
  async verifyFeaturedInventory(): Promise<void> {
    const seeAll = await scrollToElement(
      selectors.home.featuredInventorySeeAll,
      'Featured Inventory "See all" control',
    );
    await expect(seeAll).toBeDisplayed({
      message: 'The Featured Inventory "See all" control should be visible after scrolling down.',
    });
  }

  // --- Actions ---
  /** Open the side navigation drawer via the header menu button. */
  async openMenu(): Promise<void> {
    await this.tap(this.menuButton, 'Home menu button');
  }
  async closeMenu(): Promise<void> {
    await this.tap(this.drawerClose, 'Close drawer button');
  }

  /**
   * Sign out from the Home screen and confirm the dialog.
   *
   * Faithful to the legacy `logout_flow.js`: tap the Home sign-out control, then
   * confirm. It does NOT open the drawer first — the legacy didn't, and the id is
   * `home-signout` (a Home control), not a `drawer-*` item. If a build moves
   * sign-out behind the menu, call `openMenu()` before this. Leaves the app on
   * the Login screen.
   */
  async signOut(): Promise<void> {
    await this.tap(this.signOutButton, 'Home sign-out button');
    await this.tap(this.signOutConfirmButton, 'Sign-out confirmation button');
  }

  async backToHome(): Promise<void> {
    await this.tap(this.backButton, 'Back to Home');
  }
  


  async navigateToNotifications(): Promise<void> {
    await this.tap(this.drawerNotifications, 'Notifications side drawer option');
  }

  async navigateToInventory(): Promise<void> {
    await this.tap(this.drawerInventory, 'Inventory side drawer option');
  }

  async navigateToRecalls(): Promise<void> {
    await this.tap(this.drawerRecalls, 'Recalls side drawer option');
  }

  async navigateToAiSearch(): Promise<void> {
    await this.tap(this.drawerAiSearch, 'AI Search side drawer option');
  }



  async openNotifications(): Promise<void> {
    await this.tap(this.notificationsAction, 'Notifications quick action');
  }

  async openAiSearch(): Promise<void> {
    await this.tap(this.aiSearchAction, 'AI Search quick action');
  }

  async openRecalls(): Promise<void> {
    await this.tap(this.recallsAction, 'Recalls quick action');
  }

  async openPerformance(): Promise<void> {
    await this.tap(this.performanceAction, 'My Performance quick action');
  }




  /** Scroll to and tap the Featured Inventory "See all" control. */
  async openSeeAllFeatured(): Promise<void> {
    const seeAll = await scrollToElement(
      selectors.home.featuredInventorySeeAll,
      'Featured Inventory "See all" control',
    );
    await seeAll.click();
  }

  /** Scroll to and open the first Featured Inventory vehicle card. */
  async openFeaturedVehicle(): Promise<void> {
    const card = await scrollToElement(
      selectors.home.featuredVehicleCard,
      'Featured Inventory vehicle card',
    );
    await card.click();
  }
}

export default new HomePage();
