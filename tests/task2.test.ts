import { test, expect } from '@playwright/test';

test('Test Case 2 - Login User with Correct Credentials', async ({ page }) => {

    await page.goto('https://automationexercise.com/');

    await page.locator("a[href='/login']").click();

    await page.locator("input[data-qa='login-email']").fill('jagadeep1234@gmail.com');

    await page.locator("input[data-qa='login-password']").fill('Test@123');

    await page.locator("button[data-qa='login-button']").click();

    await expect(page.locator("a").filter({ hasText: 'Logged in as' })).toBeVisible();

});