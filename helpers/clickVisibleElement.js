/**
 * Clicks an element only if it is visible. Waits until the element appears in the viewport.
 * Optionally retries or scrolls into view if it's not immediately visible.
 * 
 * @param {WebdriverIO.Browser} driver - The Appium driver instance.
 * @param {string | WebdriverIO.Element} selector - The selector or element to click.
 * @param {number} [timeout=10000] - Time (ms) to wait for visibility before throwing error.
 */
export async function clickVisibleElement(driver, selector, timeout = 10000) {
  let element;

  try {
    // Find element
    element = typeof selector === 'string' ? await $(selector) : selector;

    // Wait for visibility
    await element.waitForDisplayed({
      timeout,
      timeoutMsg: `❌ Element "${selector}" not visible after ${timeout}ms.`,
    });

    // Scroll into view (if supported)
    try {
      await driver.execute('mobile: scroll', { element: element.elementId, toVisible: true });
    } catch {
      // fallback for non-iOS/Android scroll
      await element.scrollIntoView();
    }

    // Ensure clickable
    await element.waitForEnabled({ timeout: 3000 });

    // Perform click
    await element.click();

    console.log(`✅ Clicked visible element: ${selector}`);
  } catch (error) {
    console.error(`⚠️ Failed to click element "${selector}": ${error.message}`);
    throw error;
  }
}
