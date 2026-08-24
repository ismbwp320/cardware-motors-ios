import fs from 'node:fs';
import path from 'node:path';
import 'dotenv/config';
import allureReporter from '@wdio/allure-reporter';
import { buildIOSCapabilities } from './capabilities';

const rootDir = process.cwd();
const recordVideo = (process.env.RECORD_VIDEO ?? 'false').toLowerCase() === 'true';

function saveArtifact(subDir: string, fileName: string, base64Data: string): void {
  const dir = path.resolve(rootDir, 'reports', subDir);
  fs.mkdirSync(dir, { recursive: true });
  const safeName = fileName.replace(/[^\w.-]+/g, '_');
  fs.writeFileSync(path.join(dir, safeName), base64Data, 'base64');
}

export const config: WebdriverIO.Config = {
  runner: 'local',

  // tsx compiles this config and the specs; point it at the root tsconfig.
  tsConfigPath: path.resolve(rootDir, 'tsconfig.json'),

  // --- Appium server (overridable via .env) ---
  hostname: process.env.APPIUM_HOST ?? '127.0.0.1',
  port: Number(process.env.APPIUM_PORT ?? 4723),
  path: '/',

  // --- What to run ---
  specs: [path.resolve(rootDir, 'test/specs/**/*.spec.ts')],
  exclude: [],

  // iOS runs one session at a time.
  maxInstances: 1,
  capabilities: [buildIOSCapabilities()],

  // --- Logging & waits ---
  logLevel: (process.env.LOG_LEVEL as WebdriverIO.Config['logLevel']) ?? 'info',
  bail: 0,
  // Global implicit wait used by any waitFor*/auto-wait call without its own timeout.
  waitforTimeout: Number(process.env.WAIT_TIMEOUT ?? 15_000),
  connectionRetryTimeout: 120_000,
  connectionRetryCount: 3,

  services: ['appium'],
  framework: 'mocha',

  // --- Reporting ---
  // `spec` prints a readable console summary; `allure` produces a rich HTML
  // report with the failure screenshots attached (see afterTest).
  reporters: [
    'spec',
    [
      'allure',
      {
        outputDir: path.resolve(rootDir, 'reports/allure-results'),
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: false,
      },
    ],
  ],

  mochaOpts: {
    ui: 'bdd',
    timeout: 120_000,
  },

  // --- Hooks ---

  /** Start a per-suite screen recording when RECORD_VIDEO=true. */
  beforeSuite: async function () {
    if (!recordVideo) return;
    await driver.startRecordingScreen({ videoType: 'mp4', videoQuality: 'medium', timeLimit: '1800' });
  },

  /** Stop and persist the recording to reports/videos. */
  afterSuite: async function (suite) {
    if (!recordVideo) return;
    const video = await driver.stopRecordingScreen();
    saveArtifact('videos', `${suite.title}.mp4`, video);
  },

  /**
   * On a FAILED test: capture a screenshot, save it to reports/screenshots, and
   * attach it to the Allure report. The failure is still surfaced by the
   * framework — this hook only adds debugging artifacts, it never swallows errors.
   */
  afterTest: async function (test, _context, result) {
    if (result.passed) return;
    const screenshot = await browser.takeScreenshot();
    saveArtifact('screenshots', `${test.parent}__${test.title}.png`, screenshot);
    await allureReporter.addAttachment('Screenshot on failure', Buffer.from(screenshot, 'base64'), 'image/png');
  },
};
