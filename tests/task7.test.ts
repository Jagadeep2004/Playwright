import { test, expect } from '@playwright/test';

test('Test Case 7 - Verify Test Cases Page', async ({ page }) => {

    await page.goto('https://automationexercise.com/');

    await page.locator("a[href='/test_cases']").click();

    await expect(page).toHaveURL(/test_cases/);

    await expect(page.locator(".title.text-center")).toContainText('TEST CASES');

});