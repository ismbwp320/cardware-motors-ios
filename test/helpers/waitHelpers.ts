import { TIMEOUTS } from '../constants/timeouts';
import type { El } from './types';

/**
 * Wait until an element is displayed, with a readable failure message.
 * Thin wrapper over WDIO's `waitForDisplayed` that standardizes the message.
 */
export async function waitUntilVisible(
  element: El,
  name: string,
  timeout: number = TIMEOUTS.medium,
): Promise<void> {
  await element.waitForDisplayed({
    timeout,
    timeoutMsg: `Expected "${name}" to be visible within ${timeout}ms, but it was not.`,
  });
}

/**
 * Wait until an element is no longer displayed (e.g. a splash or loading screen).
 */
export async function waitUntilHidden(
  element: El,
  name: string,
  timeout: number = TIMEOUTS.medium,
): Promise<void> {
  await element.waitForDisplayed({
    timeout,
    reverse: true,
    timeoutMsg: `Expected "${name}" to disappear within ${timeout}ms, but it was still visible.`,
  });
}
