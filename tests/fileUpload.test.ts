import { test, expect } from '@playwright/test';

test('File Upload', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/upload');

    await page.setInputFiles('//input[@id="file-upload"]', 'test-data/sample1.txt');

    await page.click('//input[@id="file-submit"]');

    await expect(page.locator('h3')).toHaveText('File Uploaded!');

    await expect(page.locator('//*[@id="uploaded-files"]')).toHaveText('sample1.txt');
});

test('Multiple File Upload', async ({page})=>{

    await page.goto('https://the-internet.herokuapp.com/upload');

    await page.setInputFiles('//input[@id="file-upload', ['test-data/sample1.txt', 'test-data/sample2.txt']);

    await page.click('//input[@id="file-submit"]');

    await expect(page.locator('h3')).toHaveText('File Uploaded!');

    await expect(page.locator('//*[@id="uploaded-files"]')).toHaveCount(2);
})