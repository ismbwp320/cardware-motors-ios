
import fs from 'fs';
import path from 'path';

/**
 * Takes a screenshot if a given element is visible.
 *
 * @param {string} selector - Element selector (accessibility ID, XPath, etc.)
 * @param {string} description - Element name for logs
 * @param {string} screenshotPath - File path to save screenshot
 * @param {number} timeout - Wait timeout in ms (default: 5000)
 */
export async function takeScreenshotIfVisible(selector, description, screenshotPath, timeout = 5000) {
  console.log(`🚀 Checking if "${description}" is visible before taking screenshot...`);

  try {
    const element = await $(selector);

    // Wait for element to appear
    const exists = await element.waitForExist({ timeout }).catch(() => false);
    const visible = exists && await element.isDisplayed().catch(() => false);

    if (visible) {
      // Ensure folder exists before saving
      const dir = path.dirname(screenshotPath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
        console.log(`📁 Created screenshot directory: ${dir}`);
      }

      // Save screenshot
      await driver.saveScreenshot(screenshotPath);
      console.log(`📸 Screenshot of "${description}" saved at: ${screenshotPath}`);
    } else {
      console.warn(`⚠️ "${description}" not found or not visible — skipping screenshot.`);
    }

  } catch (error) {
    console.error(`❌ Error while taking screenshot for "${description}": ${error.message}`);
  }
}