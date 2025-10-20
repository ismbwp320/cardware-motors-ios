/**
 * Waits for a UI element to disappear within a specified timeout.
 *
 * @param {string} selector - XPath or accessibility selector of the element.
 * @param {number} timeout - (optional) Maximum time in ms to wait. Default: 8000ms.
 * @param {string} description - (optional) Description for log messages.
 */
export async function waitForElementToDisappear(selector, timeout = 8000, description = 'element') {
  console.log(`🚀 Waiting for "${description}" to disappear...`);
  
  const element = await $(selector);

  // Optional small delay before checking
  await driver.pause(2000);

  const disappeared = await element.waitForExist({
    timeout,
    reverse: true,
  });

  if (!disappeared) {
    throw new Error(`❌ "${description}" still visible after ${timeout / 1000} seconds`);
  }

  console.log(`✅ "${description}" successfully disappeared`);
}
