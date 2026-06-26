import { test, expect } from '@playwright/test';

test('Test Case 18 - View Category Products', async ({ page }) => {

    await page.goto('https://automationexercise.com/');

    await expect(page.locator('.left-sidebar')).toContainText('Category');

    await page.locator("a[href='#Women']").click();

    await page.locator("a[href='/category_products/1']").click();

    await expect(page.locator('.title.text-center')).toContainText('WOMEN - DRESS PRODUCTS');

    await page.locator("a[href='#Men']").click();

    await page.locator("a[href='/category_products/3']").click();

    await expect(page.locator('.title.text-center')).toContainText('MEN - TSHIRTS PRODUCTS');

});