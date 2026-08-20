import fs from 'fs';

// const BUILD_PATH = '/Users/ismail/Library/Developer/Xcode/DerivedData/NativeApp-bgzbhshdahedkkfhmjsiqrrbypqr/Build/Products/Debug-iphonesimulator/NativeApp.app';
const BUILD_PATH = '/Users/ismail/Library/Developer/Xcode/DerivedData/Motors-chdwzfsnyrncuydzjvqicclshhit/Build/Products/Debug-iphonesimulator/Motors.app';
const VIDEO_DIR = '/Users/ismail/Catalyst_XL/cardware-motors-ios/test-results/videos';


export const config = {
  runner: 'local',
  maxInstances: 1,

  // specs: ['./test/specs/test.js'],
  // specs: ['./test/specs/**/*.test.js'],
  //   specs: [
  //   // './test/specs/initial_flow.test.js',
  //   './test/specs/login.test.js',
  //   './test/specs/hubs_flow.test.js',
  //   './test/specs/finance_flow.test.js',
  //   './test/specs/test.js'
  // ],
  specs: ['./test/specs/full_suite.js'],
  exclude: [],

  capabilities: [{
    platformName: 'iOS',
    'appium:deviceName': 'iPhone 16e',
    'appium:platformVersion': '18.6',
    'appium:automationName': 'XCUITest',
    'appium:app': BUILD_PATH,
    'appium:noReset': true,
    'appium:fullReset': false,
    maxInstances: 1
  }],

  logLevel: 'info',
  bail: 0,
  waitforTimeout: 10000,
  connectionRetryTimeout: 320000,
  connectionRetryCount: 3,

  services: ['appium'],
  framework: 'mocha',
  reporters: ['spec'],

  //
  // 🧠 Tag filtering setup
  //

  mochaOpts: {
    ui: 'bdd',
    timeout: 180000,
    grep: process.env.GREP || '', // <-- This line enables tag-based filtering
    invert: process.env.INVERT_GREP === 'true' // Optional: exclude tags if needed
  },

  hostname: '127.0.0.1',
  port: 4723,
  path: '/',

  //
  // 🎥 START/STOP VIDEO FOR ENTIRE SUITE
  //
  before: async function () {
    console.log('🎬 Starting full-session screen recording...');
    try {
      await browser.startRecordingScreen({
        videoType: 'mpeg4', // or 'h264'
        timeLimit: 1800, // 30 minutes max
        videoQuality: 'high',
        videoScale: '320:640'
      });
    } catch (err) {
      console.warn('⚠️ Could not start full-session recording:', err.message);
    }
  },

  after: async function () {
    console.log('🛑 Stopping full-session screen recording...');
    try {
      const video = await browser.stopRecordingScreen();

      const timestamp = new Date()
        .toISOString()
        .replace(/[:.]/g, '-');

      const videoDir = VIDEO_DIR;
      if (!fs.existsSync(videoDir)) {
        fs.mkdirSync(videoDir, { recursive: true });
      }

      const videoPath = `${videoDir}/Full_iOS_Test_Run_${timestamp}.mp4`;
      fs.writeFileSync(videoPath, video, 'base64');

      console.log(`✅ Full test session video saved: ${videoPath}`);
    } catch (err) {
      console.warn('⚠️ Could not stop or save full-session recording:', err.message);
    }

    console.log('📦 Uninstalling the app after all tests...');
    try {
      await browser.removeApp('com.mycompany.myapp'); // Replace with real bundleId
      console.log('✅ App uninstalled successfully.');
    } catch (err) {
      console.error('❌ Failed to uninstall app:', err.message);
    }
  }
};
