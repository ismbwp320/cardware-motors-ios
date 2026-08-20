import path from 'node:path';

/**
 * iOS capabilities for Appium's XCUITest driver.
 *
 * Every value is read from the environment (see `.env.example`) so the same
 * code targets an iOS Simulator or a real device by changing `TARGET`.
 *
 * Capability reference:
 *  - platformName ............... the OS family; always "iOS" here.
 *  - appium:automationName ...... the driver. "XCUITest" is Apple's official
 *                                 UI-automation backend (required for modern iOS).
 *  - appium:deviceName .......... the simulator/device name (informational for
 *                                 real devices, selective for simulators).
 *  - appium:platformVersion ..... iOS version — must match an installed runtime.
 *  - appium:app ................. path to the build to install & launch
 *                                 (.app for Simulator, .ipa for a real device).
 *  - appium:noReset ............. keep app data between sessions (faster, but may
 *                                 stay logged in). See NO_RESET in .env.
 *  - appium:autoAcceptAlerts .... auto-tap the default button on iOS system
 *                                 alerts (permissions, "Save Password?").
 */
function toBool(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined || value === '') return fallback;
  return ['1', 'true', 'yes', 'on'].includes(value.toLowerCase());
}

function resolveAppPath(appPath: string): string {
  return path.isAbsolute(appPath) ? appPath : path.resolve(process.cwd(), appPath);
}

export function buildIOSCapabilities(): WebdriverIO.Capabilities {
  const isRealDevice = (process.env.TARGET ?? 'simulator').toLowerCase() === 'device';

  const capabilities: WebdriverIO.Capabilities = {
    platformName: 'iOS',
    'appium:automationName': 'XCUITest',
    'appium:deviceName': process.env.IOS_DEVICE_NAME ?? 'iPhone 16',
    'appium:platformVersion': process.env.IOS_PLATFORM_VERSION ?? '18.6',
    'appium:noReset': toBool(process.env.NO_RESET, true),
    'appium:autoAcceptAlerts': toBool(process.env.AUTO_ACCEPT_ALERTS, false),
    // Keep the WDA session alive between commands and give WDA time to boot.
    'appium:newCommandTimeout': 240,
    'appium:wdaLaunchTimeout': 120_000,
    'appium:wdaConnectionTimeout': 120_000,
  };

  // Install & launch a build if a path is given; otherwise Appium launches an
  // already-installed app by bundle id (below).
  if (process.env.APP_PATH) {
    capabilities['appium:app'] = resolveAppPath(process.env.APP_PATH);
  }
  if (process.env.APP_BUNDLE_ID) {
    capabilities['appium:bundleId'] = process.env.APP_BUNDLE_ID;
  }

  if (isRealDevice) {
    // A physical device needs its UDID and Xcode signing so WebDriverAgent can
    // be built & installed onto the phone.
    capabilities['appium:udid'] = process.env.IOS_UDID;
    capabilities['appium:xcodeOrgId'] = process.env.XCODE_ORG_ID;
    capabilities['appium:xcodeSigningId'] = process.env.XCODE_SIGNING_ID ?? 'Apple Development';
    if (process.env.WDA_BUNDLE_ID) {
      capabilities['appium:updatedWDABundleId'] = process.env.WDA_BUNDLE_ID;
    }
  }

  return capabilities;
}
