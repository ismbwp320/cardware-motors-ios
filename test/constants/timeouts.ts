/**
 * Named wait budgets (ms). Use these instead of scattering magic numbers so the
 * intent of each wait is obvious and tuning is centralized.
 *
 *  - short:  quick UI transitions (a button appearing after a tap).
 *  - medium: default for most interactions (matches wdio `waitforTimeout`).
 *  - long:   app boot / splash / post-login screen load.
 */
export const TIMEOUTS = {
  short: 5_000,
  medium: 15_000,
  long: 30_000,
} as const;
