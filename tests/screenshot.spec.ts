
import { expect, test} from "@playwright/test";

test("demowebshot-screenshot",async({page})=>{


    await page.goto("https://demowebshop.tricentis.com/")
    let timestamp = Date.now()
    await page.screenshot({path:'screenshot/demo'+timestamp +'.png',fullPage:true})

    let logo=page.getByAltText("Tricent demo web shop")
    await logo.screenshot({path:'screenshot/demo'+timestamp +'.png'})
    await page.waitForTimeout(2000)

})

test.only("screnshotby config", async({page})=>{

   await page.goto("https://www.saucedemo.com/")
   await page.locator("#user-name").fill("standard_user")
   await page.locator("[name='password']").fill("secret_sauce")
   await page.locator(".submit-button").click()
   await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

})