/**
 * Clicks an element only if it is visible. Waits until the element appears in the viewport.
 * Optionally retries or scrolls into view if it's not immediately visible.
 * 
 * @param {WebdriverIO.Browser} driver - The Appium driver instance.
 * @param {string | WebdriverIO.Element} selector - The selector or element to click.
 * @param {number} [timeout=10000] - Time (ms) to wait for visibility before throwing error.
 */
export async function checkElementVisiblity(driver, selector, timeout = 10000) {
    let element;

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
        console.log(`✅ Visible element: ${selector}`);
    } catch {
        // fallback for non-iOS/Android scroll
        await element.scrollIntoView();
        console.error(`⚠️ Element not visible "${selector}": ${error.message}`);
    }
}
