/**
 * Centralized selector catalogue — the single source of truth for element locators.
 *
 * ── Selector strategy for iOS (recommended order) ──────────────────────────
 *  1. Accessibility id (`~name`)  ← PREFERRED. Stable, fast, language-independent.
 *     The app exposes proper ids (login-email-input, home-hero-greeting, …), so
 *     almost everything below uses this strategy.
 *  2. iOS predicate string (`-ios predicate string:...`) — when an element has no
 *     id but a reliable attribute (name/label/type). Used for the tab bar, whose
 *     labels are auto-generated ("Home, tab, 1 of 3"); BEGINSWITH tolerates the
 *     changing "N of M" suffix.
 *  3. iOS class chain (`-ios class chain:...`) — for structural/nth-child needs.
 *  4. XPath — AVOID: slowest on iOS and breaks on the smallest layout change.
 *
 * Keeping the strings here (not in the page classes) means a UI id change is a
 * one-line edit in one file, and no selector is ever duplicated.
 */
export const selectors = {
  login: {
    heading: '~Dealership Management, Reimagined',
    emailInput: '~login-email-input',
    passwordInput: '~login-password-input',
    submitButton: '~login-submit',
  },

  home: {
    heroGreeting: '~home-hero-greeting',
    quickActionsTitle: '~quick-actions-title',
    menuButton: '~home-menu',
    signOutButton: '~home-signout',
    featuredInventorySeeAll: '~featured-inventory-see-all',
  },

  // Bottom tab bar. Labels look like "Home, tab, 1 of 3"; BEGINSWITH ignores the
  // position suffix so adding/removing a tab won't break these.
  tabBar: {
    home: '-ios predicate string:name BEGINSWITH "Home, tab"',
    inventory: '-ios predicate string:name BEGINSWITH "Inventory, tab"',
    aiSearch: '-ios predicate string:name BEGINSWITH "AI Search, tab"',
  },

  inventory: {
    searchInput: '~inventory-search',
  },
} as const;
