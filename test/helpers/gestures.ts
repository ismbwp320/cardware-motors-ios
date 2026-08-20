import { $, driver } from '@wdio/globals';
import type { El } from './types';

export type SwipeDirection = 'up' | 'down' | 'left' | 'right';

/**
 * Swipe the screen once in a direction. `direction: 'up'` moves content up
 * (i.e. scrolls the page DOWN toward later content).
 */
export async function swipe(direction: SwipeDirection = 'up'): Promise<void> {
  await driver.execute('mobile: swipe', { direction });
}

/**
 * Scroll until an element is displayed, then return it. Native iOS scroll views
 * don't reliably support WDIO's `scrollIntoView`, so we swipe and re-check —
 * this is the one scrolling helper worth having.
 */
export async function scrollToElement(
  selector: string,
  name: string,
  direction: SwipeDirection = 'up',
  maxSwipes = 12,
): Promise<El> {
  const element = $(selector);
  for (let attempt = 1; attempt <= maxSwipes; attempt++) {
    if (await element.isDisplayed().catch(() => false)) {
      return element;
    }
    await swipe(direction);
    await driver.pause(300);
  }
  throw new Error(
    `"${name}" was not found after ${maxSwipes} "${direction}" swipes (selector: ${selector}).`,
  );
}

/**
 * Dismiss the software keyboard if it's open. Tapping submit buttons often fails
 * on iOS because the keyboard covers them. Safe to call unconditionally.
 */
export async function hideKeyboardIfVisible(): Promise<void> {
  if (!(await driver.isKeyboardShown())) return;
  // hideKeyboard throws if the keyboard offers no dismiss affordance — that case
  // is benign (nothing to dismiss), so we swallow only it.
  await driver.hideKeyboard().catch(() => undefined);
}
