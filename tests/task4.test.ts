import { test,chromium,expect,Page,Browser } from '@playwright/test';

test("Testcase 2 - Login using valid credentials ",async({page})=>{
   
    await page.goto("https://automationexercise.com/")

    await page.click("//a[normalize-space()='Signup / Login']");

    await page.fill("//input[@data-qa='login-email']","jagadeep1234@gmail.com")
    await page.fill("//input[@placeholder='Password']","Test@123")

    await page.click("//button[normalize-space()='Login']")

    await expect(page.locator("//*[@id='header']/div/div/div/div[2]/div/ul/li[10]/a")).toContainText("Logged in")

    await page.click("//*[@id='header']/div/div/div/div[2]/div/ul/li[4]/a")

    await expect(page.locator("//*[@id='form']/div/div/div[1]/div/h2")).toContainText("Login to your account")


});