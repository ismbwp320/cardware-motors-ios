# iOS Test Automation Framework — Appium · WebdriverIO · TypeScript

An end-to-end iOS UI automation framework for the **Motors** app, built on **Appium (XCUITest)**, **WebdriverIO v9**, **TypeScript**, and **Mocha**. It follows the **Page Object Model**, keeps selectors and credentials out of the tests, and produces screenshots + an Allure report on failure.

---

## 1. Project structure

```text
cardware-motors-ios/
├── config/
│   ├── wdio.conf.ts              # WebdriverIO + Appium + Mocha config, hooks, reporting
│   └── capabilities.ts           # iOS capabilities builder (Simulator ↔ real device via env)
│
├── test/
│   ├── specs/                    # Tests — read like business flows, no implementation detail
│   │   ├── auth/login.spec.ts
│   │   ├── auth/logout.spec.ts
│   │   ├── home/home.spec.ts
│   │   ├── home/navigate-to-inventory.spec.ts
│   │   ├── inventory/inventory.spec.ts
│   │   ├── inventory/compare.spec.ts
│   │   ├── notifications/notifications.spec.ts
│   │   ├── recalls/recalls.spec.ts
│   │   ├── vehicle/vehicle-details.spec.ts
│   │   └── ai-search/ai-search.spec.ts
│   │
│   ├── pages/                    # Page Object Model
│   │   ├── BasePage.ts           # shared, element-based actions (tap/type/wait)
│   │   ├── LoginPage.ts
│   │   ├── HomePage.ts
│   │   ├── InventoryPage.ts
│   │   ├── ComparePage.ts
│   │   ├── NotificationsPage.ts
│   │   ├── RecallsPage.ts
│   │   ├── VehicleDetailsPage.ts
│   │   └── AiSearchPage.ts
│   │
│   ├── components/               # Reusable cross-screen UI
│   │   └── TabBar.ts             # bottom tab navigation
│   │
│   ├── flows/                    # Cross-page user journeys (orchestrate pages)
│   │   └── authFlow.ts           # ensureLoggedIn — idempotent login
│   │
│   ├── helpers/                  # Only utilities WDIO doesn't already provide well
│   │   ├── types.ts              # shared `El` type
│   │   ├── waitHelpers.ts        # waitUntilVisible / waitUntilHidden
│   │   └── gestures.ts           # swipe, scrollToElement, hideKeyboardIfVisible
│   │
│   ├── data/testData.ts          # credentials sourced from env (never hardcoded)
│   └── constants/
│       ├── selectors.ts          # single source of truth for all locators
│       └── timeouts.ts           # named wait budgets
│
├── .env / .env.example           # configuration & secrets (.env is git-ignored)
├── tsconfig.json                 # TypeScript (run by tsx, type-checked by tsc)
├── eslint.config.js              # flat ESLint config (type-aware)
├── package.json
└── reports/                      # generated: screenshots, videos, allure (git-ignored)
```

### Selector strategy (and why)

The app is instrumented with **accessibility IDs**, which is the recommended iOS strategy:

| Priority | Strategy | Example | When |
|---|---|---|---|
| 1 | **Accessibility ID** (`~id`) | `~login-submit` | **Default.** Stable, fast, survives layout & copy changes. |
| 2 | iOS predicate string | `-ios predicate string:name BEGINSWITH "Home, tab"` | No ID, but a reliable attribute. Used for the tab bar. |
| 3 | iOS class chain | `-ios class chain:**/XCUIElementTypeButton[…]` | Structural / nth-element needs. |
| 4 | XPath | *(avoid)* | Last resort — slowest on iOS and the most brittle. |

All locator strings live in [`test/constants/selectors.ts`](test/constants/selectors.ts); page objects reference them through getters, so no selector is ever duplicated and a UI-id change is a one-line edit.

---

## 2. Installation

**Prerequisites (macOS only for iOS):**
- macOS with **Xcode** + Command Line Tools (`xcode-select --install`)
- **Node.js ≥ 20.11**
- **Appium 3** drivers/deps are installed as project dev-dependencies; also install the iOS system deps:
  ```bash
  brew install carthage ios-deploy
  ```
- (Optional) **Allure CLI** is bundled via `allure-commandline`; Java is required to generate reports.

**Install project dependencies:**
```bash
npm install
```

**Verify the iOS toolchain** (diagnoses simulators, Xcode, WDA signing):
```bash
npx appium driver doctor xcuitest
```

---

## 3. Configuration / setup

1. Create your local env file:
   ```bash
   cp .env.example .env
   ```
2. Fill in `.env` (a working `.env` for the current simulator build is already present):
   - `TEST_USERNAME` / `TEST_PASSWORD` — login credentials (prefixed `TEST_` so they don't collide with the OS `$USERNAME`).
   - `IOS_DEVICE_NAME`, `IOS_PLATFORM_VERSION` — must match an installed simulator/runtime.
   - `APP_PATH` — path to the built app (`.app` for Simulator).
   - `APPIUM_HOST` / `APPIUM_PORT` — Appium server (default `127.0.0.1:4723`).

> The `appium` service in the config **starts and stops Appium automatically** — you don't need a separate `appium` terminal.

### Key capabilities explained (`config/capabilities.ts`)

| Capability | Purpose |
|---|---|
| `platformName: 'iOS'` | Target OS family. |
| `appium:automationName: 'XCUITest'` | Apple's official automation backend (required for modern iOS). |
| `appium:deviceName` | Simulator/device name. |
| `appium:platformVersion` | iOS version — must match an installed runtime. |
| `appium:app` | Build to install & launch (`.app` = Simulator, `.ipa` = device). |
| `appium:noReset` | `true` keeps app state between sessions (faster); `false` forces a clean state. |
| `appium:autoAcceptAlerts` | Auto-taps the default button on iOS system alerts (permissions, "Save Password?"). Off by default — see note below. |

---

## 4. Running the login test

```bash
npm run test:login
```

Runs only `test/specs/auth/login.spec.ts`. On failure a screenshot is saved to `reports/screenshots/` and attached to the Allure report.

**All available scripts:**

| Script | What it does |
|---|---|
| `npm test` | Run the full suite (`config/wdio.conf.ts`). |
| `npm run test:ios` | Same as `npm test`, explicit iOS entry point. |
| `npm run test:login` | Run only the login spec. |
| `npm run test:logout` | Run only the logout spec. |
| `npm run test:home` | Run only the Home screen spec. |
| `npm run test:inventory` | Run only the Inventory browse/search/filter spec. |
| `npm run test:compare` | Run only the vehicle comparison spec. |
| `npm run test:ai-search` | Run only the AI Search flow spec. |
| `npm run test:notifications` | Run only the Notifications flow spec. |
| `npm run test:recalls` | Run only the Recalls (VIN lookup) flow spec. |
| `npm run test:vehicle` | Run only the Vehicle Details flow spec. |
| `npm run test:device` | Run the suite against a real device (`TARGET=device`). |
| `npm run typecheck` | Type-check with `tsc` (tsx doesn't type-check at runtime). |
| `npm run lint` / `lint:fix` | ESLint (catches un-awaited WDIO calls via `no-floating-promises`). |
| `npm run report` | Generate **and** open the Allure HTML report. |

Run a single spec ad-hoc:
```bash
npx wdio run config/wdio.conf.ts --spec ./test/specs/home/navigate-to-inventory.spec.ts
```

---

## 5. Running against an iOS Simulator

1. Build the app for the simulator (Xcode → run once on the target simulator), then confirm the `.app` path:
   ```bash
   ls ~/Library/Developer/Xcode/DerivedData/Motors-*/Build/Products/Debug-iphonesimulator/Motors.app
   ```
2. Point `.env` at it and match an installed simulator:
   ```dotenv
   TARGET=simulator
   IOS_DEVICE_NAME=iPhone 16e
   IOS_PLATFORM_VERSION=18.6
   APP_PATH=/Users/you/Library/Developer/Xcode/DerivedData/Motors-xxxx/Build/Products/Debug-iphonesimulator/Motors.app
   ```
   List installed simulators/runtimes with `xcrun simctl list devices available`.
3. Run:
   ```bash
   npm test
   ```
Appium boots the simulator automatically.

> **Tip:** login is idempotent — with `NO_RESET=true` a session persists, so the suite lands on Home and skips re-logging-in. For a run that always exercises the login form from scratch, set `NO_RESET=false` so app state is cleared between runs.

---

## 6. Adapting it for a real iPhone

1. Connect the device, trust the Mac, and grab its UDID:
   ```bash
   xcrun xctrace list devices
   ```
2. Build/obtain a **signed `.ipa`** (the repo already contains `app/motors.ipa`).
3. Set the device variables in `.env`:
   ```dotenv
   TARGET=device
   IOS_UDID=00008110-XXXXXXXXXXXX
   IOS_DEVICE_NAME=Ismail's iPhone
   IOS_PLATFORM_VERSION=18.6
   APP_PATH=app/motors.ipa
   XCODE_ORG_ID=YOURTEAMID
   XCODE_SIGNING_ID=Apple Development
   WDA_BUNDLE_ID=com.yourteam.WebDriverAgentRunner
   ```
   WebDriverAgent must be code-signed with your Apple Developer team so it can be installed on the phone.
4. Run:
   ```bash
   npm run test:device
   ```

Everything else — page objects, selectors, specs — is identical across Simulator and device.

---

## 7. Best practices for adding future test cases

- **Tests describe intent only.** A spec should read as a flow (`login → verify`). No selectors, no waits, no `$` in specs.
- **One page object per screen**, one **component** per reusable cross-screen widget. They extend `BasePage` for `tap`/`type`/`waitForVisible`.
- **Multi-screen journeys go in `flows/`**, not in page objects — e.g. `ensureLoggedIn` coordinates Login + Home. This is also what keeps login **idempotent**: it skips logging in when a `noReset` session is already signed in.
- **Selectors go in `constants/selectors.ts`** — never inline, never duplicated. Prefer accessibility IDs.
- **Assertions live in page objects** (`verify…` methods) with meaningful messages, using WDIO's auto-waiting matchers (`toBeDisplayed`).
- **Credentials/test data come from `.env`** via `getCredentials()` — nothing sensitive in code.
- **Let WDIO wait for you.** Use the `waitUntil*` helpers / auto-waiting matchers; avoid fixed `driver.pause()`.
- **Never swallow failures.** Don't wrap actions in `try/catch` that hides errors — let them throw so the failure (and screenshot) is captured.
- **Run `npm run lint`** before committing — `no-floating-promises` catches the #1 flaky-test cause (a missing `await`).

---

## 8. Example: adding a second test without duplicating code

Implemented in [`test/specs/home/navigate-to-inventory.spec.ts`](test/specs/home/navigate-to-inventory.spec.ts). It reuses the existing `ensureLoggedIn` flow and adds only the new pieces:

```ts
import inventoryPage from '../../pages/InventoryPage';   // NEW page object
import tabBar from '../../components/TabBar';             // NEW shared component
import { ensureLoggedIn } from '../../flows/authFlow';    // reused login flow
import { getCredentials } from '../../data/testData';

describe('Inventory navigation (smoke)', () => {
  const { username, password } = getCredentials();

  before(async () => {
    await ensureLoggedIn(username, password);             // reused — and won't re-login if already signed in
  });

  it('navigates from Home to the Inventory tab', async () => {
    await tabBar.openInventory();
    await inventoryPage.verifyLoaded();
  });
});
```

To add it you only created:
1. `pages/InventoryPage.ts` — the new screen + its `verifyLoaded()` assertion.
2. `constants/selectors.ts` — one new entry (`inventory.searchInput`).
3. The spec above.

No existing file’s behaviour changed. That’s the scaling model for the whole suite.

---

### Notes on the `autoAcceptAlerts` capability
`autoAcceptAlerts: true` auto-taps the **default** button on every iOS system alert, which is convenient for permission prompts but will also accept a "Save Password?" keychain prompt. Leave it `false` (default) and handle specific alerts explicitly if you need the non-default choice; set it `true` for hands-free smoke runs where accepting is fine.

### Legacy files
The previous JavaScript suite (`wdio.conf.js`, `helpers/`, `constants/`, `test/specs/*.js`) is superseded by this framework and excluded from linting. The Home (`home_flow.js`), Inventory (`inventory_flow.js`), AI Search (`ai_search_flow.js`), and Logout (`logout_flow.js`) flows have already been migrated to the TypeScript suite — see [`test/specs/home/home.spec.ts`](test/specs/home/home.spec.ts), [`test/specs/inventory/`](test/specs/inventory), [`test/specs/ai-search/ai-search.spec.ts`](test/specs/ai-search/ai-search.spec.ts), and [`test/specs/auth/logout.spec.ts`](test/specs/auth/logout.spec.ts) — and removed, along with the now-orphaned `full_suite.js` aggregator that only existed to import them. The only remaining legacy `.js` spec is `login.js`, whose flow is already covered by [`test/specs/auth/login.spec.ts`](test/specs/auth/login.spec.ts).
