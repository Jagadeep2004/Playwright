// import { test, expect } from '@playwright/test';

// test("Simple Alert",async({page})=>{
//     await page.goto("https://www.testmuai.com/selenium-playground/javascript-alert-box-demo/")

//     let actual=""

//     page.once("dialog",async(alert)=>{
//         console.log(alert.message())
//         actual=alert.message()  
//         alert.accept()
//         console.log("Alert accepted")
//     })

//     await page.click("//*[@id='__next']/div/main/section[2]/div/div/div/div[1]/p/button")

//     await expect(actual,"I am an alert box!")
// })

// test("Confirmation Alert",async({page})=>{
//     await page.goto("https://www.testmuai.com/selenium-playground/javascript-alert-box-demo/")

//     let actual=""

//     page.once("dialog",async(alert)=>{
//         console.log(alert.message())
//         actual=alert.message()  
//         alert.dismiss()
//         console.log("Alert dismissed")
//     })

//     await page.waitForTimeout(5000)
//     await page.click("//p[@class='text-gray-900 text-size-16 mt-10 text-black font-bold']//button[@type='button'][normalize-space()='Click Me']")

//     await expect(actual,"Press a button!")
//     await expect(page.locator("//p[@id='confirm-demo']")).toHaveText("You pressed Cancel!")
// })


// test("Task 5 - Prompt Alert handling",async({page})=>{
//     await page.goto("https://www.testmuai.com/selenium-playground/javascript-alert-box-demo/")

//     let actual=""

//     page.once("dialog",async(alert)=>{
//         console.log(alert.message())
//         actual=alert.message()  
//         alert.accept("Jagadeep")
//         console.log("Alert accepted")
//     })

//     await page.waitForTimeout(5000)
//     await page.click("//*[@id='__next']/div/main/section[2]/div/div/div/div[3]/p[1]/button")

//     await expect(actual,"Please enter your name")
//     await expect(page.locator("//p[@id='prompt-demo']")).toHaveText("You have entered 'Jagadeep' !")
// })