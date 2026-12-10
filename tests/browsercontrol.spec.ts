
import {chromium, test} from '@playwright/test'

test ("browsercontrol", async({page})=>{

   await page.goto("https://demowebshop.tricentis.com/");
   let size = page.viewportSize()
   console.log("Display the size : " , size);
   
   await page.setViewportSize({width :600, height:500})
    let size1 = page.viewportSize()
    console.log("Display the updated size : " , size1);
    
    await page.waitForTimeout(2000)
    let titleofapp:string = await page.title()
    let urlofapp : string = await page.url()

    console.log("Display the title of app : " ,titleofapp);
    console.log("Display the URL of app : " ,urlofapp);
         
})

test("Contextcookies",async({browser})=>{

    const context1 =await browser.newContext()
    const page1 = await context1.newPage()
    await page1.goto("https://demowebshop.tricentis.com/");
    console.log("Display the Cookies 1: " ,await context1.cookies())
    
    const context2 =await browser.newContext()
    const page2 = await context2.newPage()
    await page2.goto("https://www.google.com/");
    console.log("Display the Cookies 2:" ,await context2.cookies())
    
})

test("chromium" , async()=>{

    let browser =await chromium.launch()
    let context = await browser.newContext()
    let page = await context.newPage()
    await page.goto ("https://www.google.com/");
    await page.waitForTimeout(6000)

})

test.only("screenshot", async({page})=>{
 await page.goto ("https://www.google.com/");
 await page.screenshot ({path:"screenshot/googleSS.png"})
})