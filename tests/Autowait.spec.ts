
import {expect, Locator, test} from '@playwright/test'

//entire file autowait

//test.use({actionTimeout:20000})

test("Auto wait", async({page})=>{


    //set timeout for entire test case
        page.setDefaultTimeout(20000)    
        await page.goto("https://www.saucedemo.com/");
        await page.locator("input#user-name ").fill("standard_user")
        await page.locator("input#password ").fill("secret_sauce")

        await page.locator("input#login-button").click({timeout:10000})// perticular method wait is 

})