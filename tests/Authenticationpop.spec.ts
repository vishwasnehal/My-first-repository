

import {expect, Locator, test} from '@playwright/test'

test("Authentication" , async({browser})=>{

    let context = await browser.newContext({
        httpCredentials:{
            username:"admin",
            password:"admin"

        }
    })
     let page = context.newPage()
     await (await page).goto("https://the-internet.herokuapp.com/basic_auth")
     await expect((await page).locator("//p")).toContainText("Congratulations! You must have the proper credentials.")
    
})