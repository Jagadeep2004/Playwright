import { test, expect } from '@playwright/test';

test('Test Case 5 - Register Existing User', async ({ page }) => {

    await page.goto('https://automationexercise.com/login');

    await page.locator("input[data-qa='signup-name']").fill('Jagadeep');

    await page.locator("input[data-qa='signup-email']").fill('jagadeep1234@gmail.com');

    await page.locator("button[data-qa='signup-button']").click();

    await expect(page.locator("text=Email Address already exist!")).toBeVisible();

});