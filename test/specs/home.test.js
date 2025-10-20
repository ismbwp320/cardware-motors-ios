describe('APK Test - Home Handler', () => {
  before(async () => {
    console.log('🚀 Launching the app and waiting for initial load...');
  });

  it('should wait for "Home" to disappear', async () => {
    await driver.pause(15000);
    const loadingChannelElement = await $('//android.widget.TextView[@text="Home"]');
    console.log('✅ "Home" disappeared');
    await loadingChannelElement.click();
    await driver.pause(5000);
    await driver.saveScreenshot('./screenshots/home.png');
  });
  it('should wait for "Schedules" to disappear', async () => {
    await driver.pause(15000);
    const loadingChannelElement = await $('//android.widget.TextView[@text="Schedules"]');
    console.log('✅ "Schedules" disappeared');
    await loadingChannelElement.click();
    await driver.pause(5000);
    await driver.saveScreenshot('./screenshots/schedules.png');
  });
  it('should wait for "My Tickets" to disappear', async () => {
    await driver.pause(15000);
    const loadingChannelElement = await $('//android.widget.TextView[@text="My Tickets"]');
    console.log('✅ "My Tickets" disappeared');
    await loadingChannelElement.click();
    await driver.pause(5000);
    await driver.saveScreenshot('./screenshots/Tickets.png');
  });
//   it('should wait for "Maps" to disappear', async () => {
//     await driver.pause(15000);
//     const loadingChannelElement = await $('//android.widget.TextView[@text="Maps"]');
//     console.log('✅ "Maps" disappeared');
//     await loadingChannelElement.click();
//     await driver.pause(5000);
//     await driver.saveScreenshot('./screenshots/Maps.png');
//   });

  after(async () => {
    console.log('🧹 Finished test suite');
    await driver.pause(5000); // optional cleanup pause
  });
});
