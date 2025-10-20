
/**
 * Clicks an element if it becomes visible within the timeout.
 *
 * @param {string} selector - The element selector (XPath, accessibility ID, etc.)
 * @param {string} description - Human-readable element name for logs.
 * @param {number} timeout - Optional timeout in ms (default: 8000ms)
 */
export async function clickVisibleElementandCheck(selector, description = 'element', timeout = 8000) {
  console.log(`🚀 Waiting for "${description}" to be visible...`);

  const element = await $(selector);

  try {
    await element.waitForDisplayed({ timeout });
    console.log(`✅ "${description}" is visible. Attempting to click...`);

    await element.click();
    console.log(`✅ Successfully clicked on "${description}".`);

    // Wait briefly for UI transition
    await driver.pause(500);

    // Optional verification: check if the element disappeared after click
    const isGone = await element.waitForExist({ timeout: 3000, reverse: true }).catch(() => false);
    if (isGone) {
      console.log(`🎉 "${description}" successfully disappeared after click.`);
    } else {
      console.warn(`⚠️ "${description}" may still be visible after click.`);
    }

  } catch (error) {
    console.error(`❌ Failed to click "${description}" within ${timeout / 1000}s: ${error.message}`);
  }
}


/**
 * Enters text into an input field after verifying its existence.
 *
 * @param {string} selector - The selector for the input field.
 * @param {string} value - The text to enter.
 * @param {string} description - A short description for logging.
 * @param {number} timeout - Timeout in milliseconds (default: 3000ms).
 */
export async function enterText(selector, value, description = 'input field', timeout = 3000) {
  const element = await $(selector);
  await element.waitForExist({ timeout, timeoutMsg: `❌ ${description} not found` });
  await element.setValue(value);
  console.log(`✅ Entered value into ${description}`);
}
