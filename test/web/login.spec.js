import { test, expect } from '@playwright/test';

test.describe('Login Page', () => {
  test('should log in successfully', async ({ page }) => {
    await page.goto('http://localhost:8080/channel/7daac2ea-bf8e-46b9-b7cc-96550cffbd90?is_modal_presentation=false&name=Get%20Started&group_name=Welcome&from=drawer&key=channel_7daac2ea-bf8e-46b9-b7cc-96550cffbd90');
    await page.getByTestId('menu-icon').click();
    await page.getByTestId('login-link').click();
    await page.getByTestId('Email Address').fill('justin@catalystxl.com');
    await page.getByTestId('Password').fill('Vacation2025!!');
    await page.getByTestId('Sign in').click();
    await page.waitForTimeout(5000);
    await page.getByTestId('menu-icon').click();
    await page.getByText('').click();
    await page.getByTestId('720 Hub Dev').click();
    await page.getByTestId('menu-icon').click();
    await page.getByText('Finance', { state: 'visible', timeout: 3000 }).click();
    await page.waitForTimeout(5000);
    await page.getByTestId('Chevy-GM').click();
    await page.getByTestId('add-expense-btn', { state: 'visible', timeout: 3000 }).click();
    // await page.getByRole('button', { name: '󰐕' }, { state: 'visible', timeout: 3000 }).click();
    await page.getByTestId('reimbursement-option', { state: 'visible', timeout: 3000 }).click();
    await page.getByText('Select Dealership Address', { state: 'visible', timeout: 7000 }).nth(1).click();
    await page.waitForTimeout(4000);
    await page.getByTestId('Yogi', { state: 'visible', timeout: 10000 }).click();
    await page.pause();
    await page.getByTestId('Expense Name', { state: 'visible', timeout: 10000 }).fill('expense');
    await page.locator('div').filter({ hasText: /^$/ }, { state: 'visible', timeout: 10000 }).first().click();
    await page.getByRole('textbox', { name: 'Enter expense description...' }, { state: 'visible', timeout: 10000 }).fill('Test Desc');
    await page.locator('div').filter({ hasText: /^Save$/ }, { state: 'visible', timeout: 10000 }).first().click();
    await page.getByTestId('Choose Category', { state: 'visible', timeout: 10000 }).click();
    await page.waitForTimeout(4000);
    await page.getByTestId('Clinics', { state: 'visible', timeout: 10000 }).click();
    await page.pause();
    await page.getByTestId('next-btn', { state: 'visible', timeout: 10000 }).click();
    await page.getByRole('textbox', { name: 'Invoice Number' }).fill('INV-1001');
    await page.getByRole('textbox', { name: 'Total Expense Amount' }).fill('23');
    // await page.getByText('10-24-').click();
    // await page.getByRole('option', { name: 'Choose Saturday, October 18th,' }).click();
    // await page.getByText('10-18-').click();
    // await page.getByText('October 2025').click();
    // await page.getByText('October 2025').click();
    // await page.getByRole('button', { name: 'Previous Month' }).click();
    // await page.getByRole('option', { name: 'Choose Wednesday, September 10th,' }).click();
    await page.getByText('Select Exception Type').click();
    await page.waitForTimeout(2000);
    await page.locator('div').filter({ hasText: /^Dealer is Payee$/ }).nth(2).click();
    await page.getByRole('button', { name: 'Next' }, { state: 'visible', timeout: 10000 }).click();

    await page.getByRole('textbox', { name: 'Submitter Full Name' }).fill('Submitter Name');
    await page.waitForTimeout(2000);
    await page.getByText('Tap to sign').click();
    await page.locator('canvas').click({
      position: {
        x: 269,
        y: 93
      }
    });
    await page.waitForTimeout(2000)
    await page.getByRole('button', { name: 'Confirm' }).click();
    await page.getByRole('button', { name: ' Submit Expense Request' }).click();
    await page.getByRole('button', { name: 'Go to Dashboard' }).click();


    await page.getByTestId('Chevy-GM').click();
    await page.getByTestId('add-expense-btn', { state: 'visible', timeout: 3000 }).click();
    await page.getByTestId('direct-pay-option', { state: 'visible', timeout: 3000 }).click();
    await page.getByTestId('Select Dealership Address', { state: 'visible', timeout: 3000 }).click();
    await page.waitForTimeout(4000);
    // await page.getByTestId('showroom 1', { state: 'visible', timeout: 10000 }).click();
    await page.pause();
    await page.getByTestId('Enter name of payee', { state: 'visible', timeout: 3000 }).fill('Payee Name');
    await page.getByTestId('Expense Name', { state: 'visible', timeout: 3000 }).fill('Expense Name');
    await page.getByTestId('Choose Category', { state: 'visible', timeout: 3000 }).click();
    await page.getByTestId('Clinics', { state: 'visible', timeout: 3000 }).click();
    await page.getByRole('button', { name: 'Next' }, { state: 'visible', timeout: 10000 }).click();
  });

  // test('should go to home', async ({ page }) => {
  //   await page.goto('http://192.168.1.39:8080/channel/7daac2ea-bf8e-46b9-b7cc-96550cffbd90?is_modal_presentation=false&name=Get%20Started&group_name=Welcome&from=drawer&key=channel_7daac2ea-bf8e-46b9-b7cc-96550cffbd90');
  //   const menuIcon = page.locator('div', { hasText: '' });
  //   await menuIcon.click();
  //   const image = page.locator('img[alt="Image Card Module"]');
  //   await expect(image).toBeVisible();
  // });


  // test('should Hub dev Page', async ({ page }) => {
  // await page.goto('http://192.168.1.39:8080/channel/5a2ee381-6eb1-4ce9-9940-5f8f53f33e47?is_modal_presentation=false&name=Welcome&group_name=Oct%202025%20Monthly%20Updates&from=drawer&key=channel_5a2ee381-6eb1-4ce9-9940-5f8f53f33e47');
  // await page.getByRole('button', { name: '' }).click();
  // await page.getByText('').click();
  // await page.getByText('Hub Dev').click();
  //   await page.waitForLoadState('networkidle');
  //   const emailInput = page.getByPlaceholder('Enter your email address');
  //   await emailInput.waitFor({ state: "visible" });

  //   await emailInput.fill('justin@catalystxl.com');
  //   // const passwordInput = page.getByPlaceholder('Enter your password');
  //   // await passwordInput.fill('Vacation2025!!');
  //   await page.getByText('Sign in').click();
  //   await page.getByText('Sign in').click();
  //   // await page.fill('input[name="password"]', 'Password123');
  //   // await page.getByTestId('forgot_password_link').click();
  //   // await expect(page.locator('text=Welcome')).toBeVisible();
  // });

  // test('should Finance Page', async ({ page }) => {
  //   await page.goto('http://192.168.1.39:8080/channel/05940be3-bd5e-4c41-8f3d-12c66b70bb0f?is_modal_presentation=false&name=Quick%20Guide&group_name=Support&from=drawer&key=channel_05940be3-bd5e-4c41-8f3d-12c66b70bb0f');
  //   await page.getByRole('button', { name: '' }).click();
  //   await page.getByText('Finance').click();
  //   await page.getByText('Chevy-GM01/01/2025 - 01/01/2026Total budget: $22,000.51$').click();
  // });


  // test('should complete Reimbursement payment flow', async ({ page }) => {
  //   await page.getByRole('button', { name: '󰐕' }).click();
  //   await page.getByTestId('reimbursement-option').click();
  //   await page.getByText('Select Dealership Address').nth(1).click();
  //   await page.getByText('showroom 1', { exact: true }).click();
  //   await page.getByRole('textbox', { name: 'Expense Name' }).fill('expense');
  //   await page.locator('div').filter({ hasText: /^$/ }).first().click();
  //   await page.getByRole('textbox', { name: 'Enter expense description...' }).fill('Test Desc');
  //   await page.locator('div').filter({ hasText: /^Save$/ }).first().click();
  //   await page.getByText('Choose Category').click();
  //   await page.getByText('Auto shows').click();
  //   await page.getByRole('button', { name: 'Next' }).click();
  // });
  // test('should enter expense information', async ({ page }) => {
  //     await page.goto('http://localhost:8080/channel/dealership/e88bdf4d-d461-4bf1-b829-e6ab2c204380/request_expense?is_direct=false&availableBalance=5911.15');
  //     await page.getByRole('textbox', { name: 'Invoice Number' }).fill('INV-1001');
  //     await page.getByRole('textbox', { name: 'Total Expense Amount' }).fill('23');
  //     await page.getByText('10-24-').click();
  //     await page.getByRole('option', { name: 'Choose Saturday, October 18th,' }).click();
  //     await page.getByText('10-18-').click();
  //     await page.getByText('October 2025').click();
  //     await page.getByText('October 2025').click();
  //     await page.getByRole('button', { name: 'Previous Month' }).click();
  //     await page.getByRole('option', { name: 'Choose Wednesday, September 10th,' }).click();
  //     await page.getByText('Select Exception Type').click();
  //     await page.locator('div').filter({ hasText: /^Dealer is Payee$/ }).nth(2).click();
  //     await page.getByRole('textbox', { name: 'Submitter Full Name' }).fill('Submitter Name');
  //     await page.getByText('Tap to sign').click();
  //     await page.locator('canvas').click({
  //   position: {
  //     x: 269,
  //     y: 93
  //   }
  // });
  // await page.getByRole('button', { name: 'Confirm' }).click();
  // await page.getByRole('button', { name: ' Submit Expense Request' }).click();
  //   await page.getByRole('button', { name: 'Go to Dashboard' }).click();

  //   });

});