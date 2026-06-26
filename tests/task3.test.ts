import { test, expect } from '@playwright/test';

test('Test Case 3 - Login User with Incorrect Credentials', async ({ page }) => {

    await page.goto('https://automationexercise.com/');

    await page.locator("a[href='/login']").click();

    await page.locator("input[data-qa='login-email']").fill('eerdtt@gmail.com');

    await page.locator("input[data-qa='login-password']").fill('aasdfg');

    await page.locator("button[data-qa='login-button']").click();

    await expect(page.locator("text=Your email or password is incorrect!")).toBeVisible();

});