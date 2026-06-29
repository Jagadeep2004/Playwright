import { test, expect } from '@playwright/test';

test.describe('Checkbox Tests', () => {

    test.beforeAll(async () => {
        console.log('Before All');
    });

    test.beforeEach(async ({ page }) => {
        console.log('Before Each: Navigating to Application');
        await page.goto('https://the-internet.herokuapp.com/checkboxes');
    });

    test('Check a checkbox', async ({ page }) => {

        const checkbox1 = page.locator('input[type="checkbox"]').nth(0);
        await checkbox1.check();
        await expect(checkbox1).toBeChecked();
        console.log('Checkbox 1 Checked:', await checkbox1.isChecked());
    });

    test('Uncheck a checkbox', async ({ page }) => {

        const checkbox2 = page.locator('input[type="checkbox"]').nth(1);
        await checkbox2.uncheck();
        await expect(checkbox2).not.toBeChecked();
        console.log('Checkbox 2 Checked:', await checkbox2.isChecked());
    });

    test('Handle multiple checkboxes', async ({ page }) => {

        const checkboxes = page.locator('input[type="checkbox"]');
        const count = await checkboxes.count();
        for (let i = 0; i < count; i++) {
            await checkboxes.nth(i).check();
            await expect(checkboxes.nth(i)).toBeChecked();
        }

        console.log(`Total Checkboxes Checked: ${count}`);
    });

    test.afterEach(async ({}, testInfo) => {
        console.log('After Each');
    });

    test.afterAll(async () => {
        console.log('After All');
    });

});