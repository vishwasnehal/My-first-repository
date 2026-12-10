

import {Locator, expect , test} from '@playwright/test'
test("Testcase3" , async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
     let days = ['#sunday',"#monday" ,"#tuesday", "#wednesday", "#thursday" , "#friday" , "#saturday"]
     //console.log(days)

     for (let i in days)
     {
        await page.locator(days [i]).check() ;
        console.log(days[i], "check box is checked")
        
     }
    await page.locator("#wednesday").uncheck();
    await page.locator("#thursday").uncheck();
    
     await page.waitForTimeout(3000)
})

test.only("Assignment4" , async({page})=>{

    await page.goto("https://demoapps.qspiders.com/ui/slider?sublist=0")
    let source = await page.locator("#slide").hover()
    await page.mouse.down()
   // await page.mouse.wheel(1000,0)
    let target = await page.locator("#slide").hover()
    await page.mouse.up()
     await page.waitForTimeout(3000)
})