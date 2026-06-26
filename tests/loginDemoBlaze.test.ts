import{chromium,expect,test} from '@playwright/test'

test("Login demoBLaze", async() =>{
    const browser = await chromium.launch({
        headless:false
    });

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://www.demoblaze.com/#');

    await page.click("//a[@id='login2']");
    await page.fill("//*[@id='loginusername']","admin");
    await page.fill("//*[@id='loginpassword']","admin");
    await page.click("//*[@id='logInModal']/div/div/div[3]/button[2]");
    await expect(page.locator("//*[@id='nameofuser']")).toBeVisible();

    const new_Page = await context.newPage();
    await new_Page.goto("https://www.demoblaze.com/cart.html");
    await new_Page.waitForTimeout(5000);


    //New context

    const new_context = await browser.newContext();
    const page_new =await new_context.newPage();

    await page_new.goto("https://www.demoblaze.com/cart.html");
    await new_Page.waitForTimeout(5000);



})
