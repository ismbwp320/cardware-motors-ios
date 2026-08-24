import { $, expect } from '@wdio/globals';
import { BasePage } from './BasePage';
import { selectors } from '../constants/selectors';
import { TIMEOUTS } from '../constants/timeouts';
import { hideKeyboardIfVisible } from '../helpers/gestures';

/**
 * Page object for the AI Search screen — a chat assistant that answers questions
 * about inventory. Reached via the bottom "AI Search" tab (also from the drawer
 * or the Home "AI Search" quick action).
 *
 * Migrated from the legacy `ai_search_flow.js`, which only tapped the tab (via an
 * error-swallowing click helper after a blind pause) and asserted nothing; its
 * "template chat" / "new chat" / "delete chat" cases were commented out with
 * unverified selectors.
 *
 * Grounded here: navigation, the welcome state, and sending a query by TAPPING A
 * SUGGESTION CHIP — the app exposes button labels as accessibility names, so a
 * chip's visible text is a reliable selector. Not grounded: the free-text
 * composer (the input and the unlabelled ↑ send button have no verifiable ids),
 * so `typeAndSend` exists for completeness but the spec drives the chip path
 * instead — the same treatment `ComparePage` gives its native PDF/booking actions.
 */
class AiSearchPage extends BasePage {
  // --- Welcome state ---
  private get welcomeHeading() {
    return $(selectors.aiSearch.welcomeHeading);
  }

  /** A representative starter suggestion, present in the welcome state. */
  private get electricVehiclesSuggestion() {
    return $(selectors.aiSearch.suggestionElectricVehicles);
  }

  private get electricSuvsSuggestion() {
    return $(selectors.aiSearch.suggestionElectricSuvs);
  }

  private get priceRangeSuggestion() {
    return $(selectors.aiSearch.suggestionPriceRange);
  }

  // --- Composer (unverified ids — see selectors + class doc) ---
  private get messageInput() {
    return $(selectors.aiSearch.messageInput);
  }

  private get sendButton() {
    return $(selectors.aiSearch.sendButton);
  }

  // --- State ---
  /**
   * Wait until the AI Search welcome screen has rendered. Anchored on a starter
   * suggestion chip (a button label — the most reliable marker available).
   *
   * Assumes the welcome/empty state. With `noReset`, a prior run's conversation
   * could persist; if so, relaunch clean (`NO_RESET=false`) or start a new chat.
   */
  async waitUntilLoaded(): Promise<void> {
    await this.waitForVisible(
      this.electricVehiclesSuggestion,
      'AI Search starter suggestion',
      TIMEOUTS.long,
    );
  }

  /** Non-throwing check that the AI Search welcome screen is showing. */
  async isDisplayed(options?: { timeout?: number }): Promise<boolean> {
    return this.isVisible(this.electricVehiclesSuggestion, options?.timeout);
  }

  // --- Assertions ---
  /** Assert the welcome state: the heading plus a starter suggestion chip. */
  async verifyLoaded(): Promise<void> {
    await expect(this.welcomeHeading).toBeDisplayed({
      message:
        'The AI Search screen should show the "Ask about our inventory" welcome heading.',
    });
    await expect(this.electricVehiclesSuggestion).toBeDisplayed({
      message: 'The AI Search welcome state should offer a starter suggestion prompt.',
    });
  }

  /** Assert several starter suggestion prompts are offered. */
  async verifySuggestions(): Promise<void> {
    await expect(this.electricVehiclesSuggestion).toBeDisplayed({
      message: 'Expected the "Give me electric vehicles" starter prompt.',
    });
    await expect(this.electricSuvsSuggestion).toBeDisplayed({
      message: 'Expected the "Show me electric SUVs" starter prompt.',
    });
    await expect(this.priceRangeSuggestion).toBeDisplayed({
      message: 'Expected the "What is the price range?" starter prompt.',
    });
  }

  /**
   * Assert a conversation has started, i.e. the app has left the welcome state.
   * Keys off the welcome heading disappearing — a signal that needs no
   * (unverified) response-bubble id. Safe because `verifyLoaded` has already
   * proven the heading selector resolves, so this can't silently false-pass.
   */
  async verifyConversationStarted(): Promise<void> {
    await this.waitForHidden(
      this.welcomeHeading,
      'AI Search welcome heading (should disappear once a conversation starts)',
      TIMEOUTS.medium,
    );
  }

  // --- Actions ---
  /** Send a query by tapping a starter suggestion chip (the grounded path). */
  async askViaSuggestion(): Promise<void> {
    await this.tap(
      this.electricVehiclesSuggestion,
      'Starter suggestion "Give me electric vehicles"',
    );
  }

  /**
   * Type a free-text query and submit it.
   *
   * NOTE: the composer's input and send-button ids are unverified guesses (they
   * carry no visible label). Provided for completeness / manual runs; the spec
   * uses `askViaSuggestion` instead. Wire the real ids into `selectors.aiSearch`
   * to bring this into asserted coverage.
   */
  async typeAndSend(query: string): Promise<void> {
    await this.type(this.messageInput, query, 'AI Search message input');
    await hideKeyboardIfVisible();
    await this.tap(this.sendButton, 'AI Search send button');
  }
}

export default new AiSearchPage();
