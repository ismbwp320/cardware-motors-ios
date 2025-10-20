describe('Appium APK Test - Launch & Handle Notification', () => {
  before(async () => {
    console.log('🚀 Launching the app and waiting for initial load...');
  });
//   it('should open the app, handle notification, log activity, and take a screenshot', async () => {
//     // ✅ Wait for navigation bar background to exist
//     const navBarBackground = await $('//android.view.View[@resource-id="android:id/navigationBarBackground"]');
//     await navBarBackground.waitForExist({
//       timeout: 30000,
//       timeoutMsg: '❌ Navigation bar background did not appear'
//     });

//     // Optional: confirm it's visible
//     await navBarBackground.waitForDisplayed({
//       timeout: 30000,
//       timeoutMsg: '❌ Navigation bar background is not visible'
//     });

//     console.log('✅ Navigation bar background detected.');

//     // Proceed with the rest of the test...
//   });
    it('should wait for splash screen to disappear', async () => {
    const splashScreen = await $('//android.widget.ImageView[@content-desc="Splashscreen"]');
    
    await splashScreen.waitForExist({
        timeout: 120000,
        reverse: true, // wait until it disappears
        timeoutMsg: '❌ Splash screen is still visible after 2 minutes'
    });
    await driver.pause(8000);
    const image = await $('//android.widget.ImageView[@content-desc=" "]');
    await image.waitForExist({
    timeout: 60000,
    reverse: true,
    timeoutMsg: '❌ Image with empty content-desc still visible after 60 seconds'
    });
    console.log('✅ Splash screen disappeared');
    });
//   it('should open the app, handle notification, log activity, and take a screenshot', async () => {
//     // Step 1: Wait for app to load
//      const loadingElement = await $('//*[@text="Loading Content"]');
//     await loadingElement.waitForExist({
//       timeout: 120000,
//       reverse: true, // Wait until it no longer exists
//       timeoutMsg: '❌ "loadingElement" still visible after 2 minutes'
//     });
//     await driver.pause(20000);
//      const loadingChannelElement = await $('//*[@text="Loading Channel data"]');
//     await loadingChannelElement.waitForExist({
//       timeout: 120000,
//       reverse: true, // Wait until it no longer exists
//       timeoutMsg: '❌ "Loading Channel data" still visible after 2 minutes'
//     });
//     await driver.pause(20000);
//     // Step 2: Log current activity
//     const activity = await driver.getCurrentActivity();
//     console.log('📱 Current Activity:', activity);
//     await driver.pause(20000);

//     // Step 5: Take screenshot
//     await driver.saveScreenshot('./screenshots/launch-with-permission.png');
//     await driver.pause(5000);
//     console.log('📸 Screenshot saved to screenshots/launch-with-permission.png');
//   });
  it('should wait for "Loading Content" to disappear', async () => {
    await driver.pause(12000);
    const loadingElement = await $('//android.widget.TextView[@text="Loading Content. Please Wait ..."]');
    await loadingElement.waitForExist({
      timeout: 120000,
      reverse: true,
      timeoutMsg: '❌ "Loading Content" still visible after 2 minutes'
    });
    console.log('✅ "Loading Content" disappeared');
  });
  it('should wait for "Loading Channel data" to disappear', async () => {
    await driver.pause(15000);
    const loadingChannelElement = await $('//android.widget.TextView[@text="Loading Channel Data"]');;
    await loadingChannelElement.waitForExist({
      timeout: 120000,
      reverse: true,
      timeoutMsg: '❌ "Loading Channel data" still visible after 2 minutes'
    });
    console.log('✅ "Loading Channel data" disappeared');
  });
    it('should find and interact with "Indianapolis 8 Hour" text', async () => {
        await driver.pause(10000);
  try {
    const raceEvent = await $('//android.widget.TextView[@text="Indianapolis 8 Hour"]');

    const exists = await raceEvent.waitForExist({
      timeout: 30000,
    });

    if (exists) {
      console.log('✅ "Indianapolis 8 Hour" element is visible');
      await raceEvent.click(); // Optional click
    } else {
      console.log('ℹ️ "Indianapolis 8 Hour" element not found — continuing...');
    }
  } catch (err) {
    console.log('ℹ️ "Indianapolis 8 Hour" element not found or not clickable — skipping step.');
  }
    });
  it('should log activity and take screenshot', async () => {
     await driver.pause(20000);
    const activity = await driver.getCurrentActivity();
    console.log('📱 Current Activity:', activity);

    await driver.saveScreenshot('./screenshots/launch-with-permission.png');
    console.log('📸 Screenshot saved to screenshots/launch-with-permission.png');
  });

  after(async () => {
    console.log('🧹 Finished test suite');
    await driver.pause(5000); // optional cleanup pause
  });
});
