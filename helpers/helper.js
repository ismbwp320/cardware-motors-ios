import { SELECTORS } from "../constants/constants";
import { driver } from "@wdio/globals";

export async function clickVisibleElement(
    selector,
    description = "element",
    timeout = 5000
) {
    try {
        console.log(
            `🔍 Looking for ${description} using selector: ${selector}`
        );

        // Find the element
        const element = await driver.$(selector);

        // Wait for visibility within the timeout
        const isDisplayed = await element.waitForDisplayed({
            timeout,
            timeoutMsg: `${description} not visible after ${timeout}ms`,
        });

        if (isDisplayed) {
            console.log(
                `✅ ${description} is visible. Attempting to click...`
            );

            await element.click();

            console.log(
                `👏 Successfully clicked on ${description}.`
            );
        } else {
            console.warn(
                `⚠️ ${description} is not visible after ${timeout}ms.`
            );
        }
    } catch (error) {
        console.error(
            `❌ Failed to click on ${description}.`
        );

        console.error(
            `Error details: ${error.message || error}`
        );

        // Continue test execution — don't throw
    }
}





export async function checkIfLoggedIn() {
  try {
    await clickVisibleElementandCheck(
          SELECTORS.BACK_MENU_BUTTON,
          'Back Menu Button'
        );
    // Try to locate an element that is only visible when logged in, e.g., Profile tab or Logout button
    // const profileTab = await $(SELECTORS.PROFILE_TAB);
    await clickVisibleElementandCheck(SELECTORS.PROFILE_TAB, 'Profile Tab');
    return true;
  } catch {
    return false;
  }
}

export async function logoutUser() {
   await clickVisibleElementandCheck(
        SELECTORS.LOGOUT_BUTTON,
        'Logout Button'
      );
      await driver.pause(5000);
}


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




/**
 * Clicks an element only if it is visible. Waits until the element appears in the viewport.
 * Optionally retries or scrolls into view if it's not immediately visible.
 * 
 * @param {WebdriverIO.Browser} driver - The Appium driver instance.
 * @param {string | WebdriverIO.Element} selector - The selector or element to click.
 * @param {number} [timeout=10000] - Time (ms) to wait for visibility before throwing error.
 */
// export async function clickVisibleElement(driver, selector, timeout = 10000) {
//   let element;

//   try {
//     // Find element
//     element = typeof selector === 'string' ? await $(selector) : selector;

//     // Wait for visibility
//     await element.waitForDisplayed({
//       timeout,
//       timeoutMsg: `❌ Element "${selector}" not visible after ${timeout}ms.`,
//     });

//     // Scroll into view (if supported)
//     try {
//       await driver.execute('mobile: scroll', { element: element.elementId, toVisible: true });
//     } catch {
//       // fallback for non-iOS/Android scroll
//       await element.scrollIntoView();
//     }

//     // Ensure clickable
//     await element.waitForEnabled({ timeout: 3000 });

//     // Perform click
//     await element.click();

//     console.log(`✅ Clicked visible element: ${selector}`);
//   } catch (error) {
//     console.error(`⚠️ Failed to click element "${selector}": ${error.message}`);
//     throw error;
//   }
// }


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




/**
 * Smooth scrolls up or down the screen
 * @param {WebdriverIO.Browser} driver 
 * @param {'up' | 'down'} direction 
 * @param {number} repeat 
 * @param {number} pauseMs 
 */
export async function smoothScroll(driver, direction = 'down', repeat = 1, pauseMs = 100) {
  const { width, height } = await driver.getWindowRect();
  const startX = width / 2;
  const startY = height * 0.75;
  const endY = height * 0.25;

  for (let i = 0; i < repeat; i++) {
    const moveStart = direction === 'down' ? startY : endY;
    const moveEnd = direction === 'down' ? endY : startY;

    await driver.performActions([
      {
        type: 'pointer',
        id: `finger-${direction}-${i}`,
        parameters: { pointerType: 'touch' },
        actions: [
          { type: 'pointerMove', duration: 0, x: startX, y: moveStart },
          { type: 'pointerDown', button: 0 },
          { type: 'pointerMove', duration: 1800, x: startX, y: moveEnd },
          { type: 'pointerUp', button: 0 },
        ],
      },
    ]);
    await driver.pause(pauseMs);
  }
}

/**
 * Scrolls smoothly until the end of the screen
 */
export async function scrollToEnd(driver, direction = 'down', maxScrolls = 15) {
  let prevSource = '';
  for (let i = 0; i < maxScrolls; i++) {
    await smoothScroll(driver, direction, 1, 300);
    const currentSource = await driver.getPageSource();
    if (currentSource === prevSource) {
      console.log('🛑 Reached end of screen.');
      return true;
    }
    prevSource = currentSource;
  }
  return false;
}

/**
 * Scrolls until a specific element becomes visible
 */
export async function scrollUntilVisible(driver, selector, direction = 'up', maxScrolls = 10) {
  let element;
  for (let i = 0; i < maxScrolls; i++) {
    try {
      element = await $(selector);
      if (await element.isDisplayed()) {
        console.log(`✅ Found element: ${selector}`);
        return element;
      }
    } catch {
      // continue scrolling
    }
    await smoothScroll(driver, direction, 1, 300);
  }
  console.log(`⚠️ Element ${selector} not found after scrolling ${maxScrolls} times.`);
  return null;
}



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