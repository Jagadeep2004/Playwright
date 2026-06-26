import { test, expect } from '@playwright/test';

test('Test 1 - Register User', async ({ page }) => {

    await page.goto('https://automationexercise.com/');

    await page.locator("a[href='/login']").click();

    await expect(page.locator("text=New User Signup!")).toBeVisible();

    await page.locator("input[data-qa='signup-name']").fill('JagadeepKC');
    await page.locator("input[data-qa='signup-email']").fill("jagadeep1234@gmail.com");

    await page.locator("button[data-qa='signup-button']").click();

    await expect(page.locator("text=Enter Account Information")).toBeVisible();

    await page.locator("#id_gender1").check();

    await page.locator("#password").fill('Test@123');

    await page.locator("#first_name").fill('Jagadeep');
    await page.locator("#last_name").fill('KC');
    await page.locator("#company").fill('ABC Company');
    await page.locator("#address1").fill('Coimbatore');
    await page.locator("#address2").fill('Tamil Nadu');

    await page.locator("#country").selectOption('India');

    await page.locator("#state").fill('Tamil Nadu');
    await page.locator("#city").fill('Coimbatore');
    await page.locator("#zipcode").fill('641001');
    await page.locator("#mobile_number").fill('9876543210');

    await page.locator("button[data-qa='create-account']").click();

    await expect(page.locator("h2[data-qa='account-created']")).toBeVisible();

    await page.locator("a[data-qa='continue-button']").click();

    await expect(page.locator("a").filter({ hasText: 'Logged in as' })).toBeVisible();

});