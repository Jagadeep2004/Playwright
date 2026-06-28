import { test, expect } from '@playwright/test';

test('Check', async ({ page }) => {

    await page.goto('https://www.testmuai.com/selenium-playground/simple-form-demo/');

    console.log(await page.locator("//input[@id='user-message']").getAttribute("placeholder"));

    await page.getByPlaceholder('Please enter your Message').fill('Jagadeep');

    console.log(await page.getByPlaceholder('Please enter your Message').inputValue());

    await page.locator('//button[@id="showInput"]').click();

    await page.waitForTimeout(50000);

    await expect(page.locator('//p[@id="message"]')).toHaveText('Jagadeep');

    console.log(await page.locator('//p[@id="message"]').textContent());
    
    

});