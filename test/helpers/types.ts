import { $ } from '@wdio/globals';

/**
 * The element type returned by WebdriverIO's `$` locator, derived from the
 * installed version so it stays correct across WDIO upgrades.
 */
export type El = ReturnType<typeof $>;
