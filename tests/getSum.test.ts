import { test, expect } from '@playwright/test';

test('get sum', async ({ page }) => {

    await page.goto('https://www.testmuai.com/selenium-playground/simple-form-demo/',
        {
            waitUntil : 'networkidle'
        }
    );

    const value1 = 15;
    const value2 = 25;
    const sum = value1 + value2;

    //await page.getByPlaceholder("Please enter first value").pressSequentially(value1.toString(),{delay:2000});
    await page.getByPlaceholder("Please enter first value").fill(value1.toString());
    //await page.getByPlaceholder("Please enter second value").pressSequentially(value2.toString(),{delay:2000});
    await page.getByPlaceholder("Please enter second value").fill(value2.toString());
    

    await page.getByRole('button', { name: 'Get Sum' }).click();

    //await page.waitForTimeout(5000);

    await expect(page.locator("//p[@id='addmessage']")).toHaveText(sum.toString());

})

