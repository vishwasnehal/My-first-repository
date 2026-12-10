

import {expect, Locator, test} from '@playwright/test'

test("Autowait", async({page})=>{


      
        await page.goto("https://www.saucedemo.com/");
        await page.locator("input#user-name ").fill("standard_user")
        await page.waitForTimeout(20000)
        await page.locator("input#password ").fill("secret_sauce")
        await page.waitForTimeout(20000)
        await page.locator("input#login-button").click()

})

test.only("Hardcoded wait", async({page})=>{
      
        await page.goto("https://www.amazon.in/");
        await page.locator("//input[@id='twotabsearchtextbox'] ").fill("shoes")

        await page.setDefaultTimeout(2000)
        let autosuggestion:string[] = await page.locator("//div[@role='row']").allInnerTexts()
        console.log(autosuggestion);

})