

import {Locator, expect , test} from '@playwright/test'
test("Assignment6 testcase1" , async({browser})=>{

    let context = await browser.newContext()
    let parentpage = await context.newPage()

    await parentpage.goto("https://www.flipkart.com/")
    await parentpage.locator("//input[@class ='nw1UBF v1zwn26']").first().fill("Dress")
    await parentpage.locator("//button[@title='Search for Products, Brands and More']").first().click()

  
    let [childwindow] = await Promise.all([
         parentpage.waitForEvent('popup'),
           await parentpage.locator("//div[@data-id='DREHEUHV26FCHSGW']").click()
        ])

        await childwindow.waitForLoadState('domcontentloaded')
    
   await childwindow.locator("//div[text()='XL']").click()
   await parentpage.waitForTimeout(2000)

})