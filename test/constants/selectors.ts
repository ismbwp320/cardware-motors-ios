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

  drawer: {
    header: '~drawer-header',
    aiSearch: '~drawer-ai-search',
    inventory: '~drawer-inventory',
    recalls: '~drawer-recalls',
    notifications: '~drawer-notifications',
    close: '~close-drawer',
  },

  home: {
    heroGreeting: '~home-hero-greeting',
    quickActionsTitle: '~quick-actions-title',
    menuButton: '~home-menu',
    signOutButton: '~home-signout',
    // Destructive confirm button in the sign-out dialog. The legacy `logout_flow.js`
    // used "~Sign out" but its own comment flagged the label as unverified in
    // Appium Inspector — confirm/adjust on the first device run. Matches by label,
    // so if it collides with the `home-signout` trigger, swap for a more specific
    // predicate (e.g. type = Button inside the alert).
    signOutConfirm: '~Sign out',
    featuredInventorySeeAll: '~featured-inventory-see-all',
    // Any Featured Inventory card. Ids look like "vehicle-card-<hash>"; BEGINSWITH
    // matches the first one, so the test isn't tied to a specific vehicle existing.
    featuredVehicleCard: '-ios predicate string:name BEGINSWITH "vehicle-card-"',

    // The four "Quick Actions" cards. NOTE: the app's internal ids don't match
    // the visible labels — "curate" is the "AI Search" card and "reports" is the
    // "My Performance" card. Kept as-is because they are the real, stable ids.
    quickActions: {
      notifications: '~home-action-title-notifications',
      aiSearch: '~home-action-title-curate',
      recalls: '~home-action-title-recalls',
      performance: '~home-action-title-reports',
    },
  },

  // Bottom tab bar. Labels look like "Home, tab, 1 of 3"; BEGINSWITH ignores the
  // position suffix so adding/removing a tab won't break these.
  tabBar: {
    home: '-ios predicate string:name BEGINSWITH "Home, tab"',
    inventory: '-ios predicate string:name BEGINSWITH "Inventory, tab"',
    aiSearch: '-ios predicate string:name BEGINSWITH "AI Search, tab"',
    backButton: '~Tabs',
    notificationsHeader: '~Notifications',
  },

  inventory: {
    searchInput: '~inventory-search',

    // Filter dropdowns and the sort control (the row above the results list).
    filterModel: '~inventory-filter-model',
    filterPrice: '~inventory-filter-price',
    filterBodyStyle: '~inventory-filter-body-style',
    sort: '~inventory-sort',

    // A representative option inside each dropdown. These ids encode the seed
    // data ("bolt", the "$25k–$35k" band, "suv", the price high-to-low sort), so
    // they can change if the catalogue/filters change — they are the real ids.
    optionModelBolt: '~filter-model-bolt',
    optionPrice25kTo35k: '~filter-price-$25k-–-$35k',
    optionBodyStyleSuv: '~filter-bodyType-suv',
    optionSortPriceHighToLow: '~filter-sort-price:-high-to-low',

    // First vehicle card opens details. It excludes the compare-toggle child,
    // whose id also begins with "vehicle-card-".
    vehicleCard: '-ios predicate string:name BEGINSWITH "vehicle-card-" AND NOT (name CONTAINS "compare")',
    // First card's "select for comparison" toggle.
    compareToggle: '-ios predicate string:name BEGINSWITH "vehicle-card-compare-"',
    // "View Compare" button — only present once at least one vehicle is selected.
    compareView: '~inventory-compare-view',
    // Heart / "Save vehicle" (favourite) button on a card.
    saveVehicle: '~Save vehicle',
  },

  // Notifications screen (opened from the Home quick action or the drawer).
  notifications: {
    firstItem: '~notification-ntf_001',
    // Back control on a notification's *detail* view (labelled with the list title).
    detailBackButton: '~Notifications',
  },

  // Recalls (VIN safety-recall lookup) screen.
  recalls: {
    vinInput: '~recall-vin-input',
    submitButton: '~recall-submit',
    // "Free fix" tag — present in the result only when the VIN has an open recall.
    resultFreeFix: '~Free fix',
  },

  // Vehicle Details screen (opened by tapping a Featured Inventory card).
  vehicleDetails: {
    shareButton: '~vehicle-share',
    // App overlay close button (used to dismiss the share-sheet overlay).
    closeButton: '~header.closeButton',
    snapshotTab: '~tab-snapshot',
    detailsTab: '~tab-details',
    askTab: '~tab-ask',
  },

  // Compare screen (opened from the Inventory selection bar's "View Compare").
  compare: {
    // Top tabs.
    tabSpecs: '~compare-tab-specs',
    tabVisuals: '~compare-tab-visuals',
    tabDifferences: '~compare-tab-differences',
    tabInsights: '~compare-tab-insights',
    // "Highlight unique differences only" switch.
    toggleDiffs: '~compare-toggle-diffs',
    // Footer actions.
    footerShare: '~compare-footer-share',
    footerPrint: '~compare-footer-print',
    footerBook: '~compare-footer-book',
    // Header "Clear All".
    clearAll: '~compare-clear-all',
    // App overlay close (dismisses the share-sheet overlay — same control the
    // Vehicle Details share uses).
    shareClose: '~header.closeButton',
  },

  // AI Search screen — a chat assistant that searches inventory. Reached via the
  // bottom "AI Search" tab (also from the drawer or the Home quick action).
  aiSearch: {
    // Welcome ("empty") state heading. Static text — iOS usually surfaces it as
    // the element name; if a build hides it, swap for a real id (one-line change).
    welcomeHeading: '~Ask about our inventory',

    // Starter suggestion chips on the welcome screen. This app exposes a button's
    // visible label as its accessibility name (cf. `~Save vehicle`, `~Free fix`),
    // so a chip's on-screen text IS its selector. Tapping one is the grounded way
    // to send a query — no reliance on the composer's unlabelled controls below.
    suggestionElectricVehicles: '~Give me electric vehicles',
    suggestionElectricSuvs: '~Show me electric SUVs',
    suggestionPriceRange: '~What is the price range?',

    // Free-text composer. Unlike the chips, the input and the ↑ send button carry
    // no visible text, so these ids are NOT verified — they follow the app's
    // `<screen>-<element>` convention (cf. `inventory-search`, `recall-submit`)
    // and are the likeliest ids. Confirm/adjust on the first device run; they are
    // used only by `AiSearchPage.typeAndSend`, which the spec does not assert.
    messageInput: '~ai-search-input',
    sendButton: '~ai-search-send',
  },
} as const;
