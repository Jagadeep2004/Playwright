import { test, expect } from '@playwright/test';

test('Test Case 9 - Search Product', async ({ page }) => {

    await page.goto('https://automationexercise.com/');

    await page.locator("a[href='/products']").click();

    await expect(page.locator(".features_items")).toBeVisible();

    await page.locator("#search_product").fill("shirt");

    await page.locator("#submit_search").click();

    await expect(page.locator("text=SEARCHED PRODUCTS")).toBeVisible();

   await expect(page.locator("/html/body/section[2]/div/div/div[2]/div/div[2]/div/div[1]/div[2]")).toBeVisible();

});