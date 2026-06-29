import { test, expect } from "@playwright/test";

const searchData = [
    { keyword: "Playwright", expected: "Playwright" },
    { keyword: "Selenium", expected: "Selenium" },
    { keyword: "Cypress", expected: "Cypress" }
];

test.describe("Google Search", () => {

    for (const data of searchData) {

        test(`search flow - ${data.keyword}`, async ({ page }) => {

            await page.goto("https://www.google.com");

            await page.locator('textarea[name="q"]').fill(data.keyword);
            await page.keyboard.press("Enter");

            await page.waitForSelector("h3");

            const firstResult = page.locator("h3").first();
            await firstResult.click();

            await expect(page).toHaveTitle(
                new RegExp(data.expected, "i")
            );
        });

    }
});