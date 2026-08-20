import { waitUntilVisible, waitUntilHidden } from '../helpers/waitHelpers';
import type { El } from '../helpers/types';

/**
 * Shared behaviour for every page object and component.
 *
 * It exposes a small set of reliable, element-based actions so that individual
 * pages stay declarative (they describe *what* to do, not *how* to wait/click).
 * Pages own their element getters; BasePage owns the interaction mechanics.
 */
export abstract class BasePage {
  /** Wait for an element to be visible, then tap it. */
  protected async tap(element: El, name: string, timeout?: number): Promise<void> {
    await waitUntilVisible(element, name, timeout);
    await element.click();
  }

  /** Wait for an input, focus it, clear any existing text, then type `value`. */
  protected async type(element: El, value: string, name: string, timeout?: number): Promise<void> {
    await waitUntilVisible(element, name, timeout);
    await element.click();
    await element.clearValue();
    await element.setValue(value);
  }

  /** Wait until an element is displayed. */
  protected async waitForVisible(element: El, name: string, timeout?: number): Promise<void> {
    await waitUntilVisible(element, name, timeout);
  }

  /** Wait until an element is no longer displayed. */
  protected async waitForHidden(element: El, name: string, timeout?: number): Promise<void> {
    await waitUntilHidden(element, name, timeout);
  }

  /** Non-waiting visibility check (returns false instead of throwing). */
  protected async isVisible(element: El): Promise<boolean> {
    return element.isDisplayed().catch(() => false);
  }
}
