import { chromium, expect, test } from '@playwright/test';

test("Login demoBLaze without skip", async () => {
    const browser = await chromium.launch({
        headless: false
    });

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://www.demoblaze.com/#');

    await page.click("//a[@id='login2']");
    await page.fill("//*[@id='loginusername']", "admin");
    await page.fill("//*[@id='loginpassword']", "admin");
    await page.click("//*[@id='logInModal']/div/div/div[3]/button[2]");

    await expect.soft(page.locator("//*[@id='nameofuser']")).toBeVisible();
    await expect.soft(page.getByRole("link", { name: "Log out" })).toHaveText("Log out");

    const welcomeText = await page.locator("#nameofuser").textContent();
    expect.soft(welcomeText).toBe("Welcome admin");

    await browser.close();
});
test.skip("Login demoBLaze with skip", async () => {
    test.skip(true,"It is under maintainence");
    const browser = await chromium.launch({
        headless: false
    });

    

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://www.demoblaze.com/#');

    await page.click("//a[@id='login2']");
    await page.fill("//*[@id='loginusername']", "admin");
    await page.fill("//*[@id='loginpassword']", "admin");
    await page.click("//*[@id='logInModal']/div/div/div[3]/button[2]");

    await expect.soft(page.locator("//*[@id='nameofuser']")).toBeVisible();
    await expect.soft(page.getByRole("link", { name: "Log out" })).toHaveText("Log out");

    const welcomeText = await page.locator("#nameofuser").textContent();
    expect.soft(welcomeText).toBe("Welcome admin");

    await browser.close();
});