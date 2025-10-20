// helpers/scrollHelpers.js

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
