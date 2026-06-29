import { test, expect } from '@playwright/test';
import dotenv from 'dotenv'

test('Environment Based Login Test ', async ({ page }) => {

    const baseUrl = process.env.BASE_URL!;

    await page.goto(baseUrl);

    // QA - TutorialsNinja
    if (baseUrl.includes('tutorialsninja')) {

        await page.click("//span[text()='My Account']");
        await page.click("//a[text()='Login']");

        await page.fill('#input-email', process.env.USER_NAME!);
        await page.fill('#input-password', process.env.PASSWORD!);

        await page.click("input[value='Login']");

        await expect(
            page.getByText('Edit your account information')
        ).toBeVisible();
    }

    // UAT - DemoBlaze
    else if (baseUrl.includes('demoblaze')) {

        await page.click('#login2');

        await page.fill('#loginusername', process.env.USER_NAME!);
        await page.fill('#loginpassword', process.env.PASSWORD!);

        await page.locator('button', { hasText: 'Log in' }).click();

        await expect(page.locator('#nameofuser')).toContainText('Welcome');
    }

    // PROD - Herokuapp
    else if (baseUrl.includes('herokuapp')) {

        await page.fill('#username', process.env.USER_NAME!);
        await page.fill('#password', process.env.PASSWORD!);

        await page.click('button[type="submit"]');

        await expect(page.locator('.flash.success')).toBeVisible();
        await expect(page.locator('h2')).toHaveText('Secure Area');
    }

});