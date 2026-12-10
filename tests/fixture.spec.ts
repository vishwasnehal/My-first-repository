

// console.log("----------------------Page Fixture----------------");

import  {test} from "@playwright/test"
//  test("Page Fixture",async ({page})=>{

//     await page.goto("https://demowebshop.tricentis.com/")
//     await page.waitForTimeout(3000);

//     await page.goto("https://www.instagram.com/")
//     await page.waitForTimeout(2000);

//  })

// console.log("----------------------Browser Fixture----------------");

// test ("Browser Fixture" ,async({browser})=>{

//     let conntext1 = await browser.newContext()
//     let page1 = await conntext1.newPage()
//      page1.goto ("https://demowebshop.tricentis.com/");

//     let context2 = await browser.newContext()
//     let page2 = await context2.newPage()
//      page2 .goto ("https://www.instagram.com/")

//     await page2.waitForTimeout (3000);
    
//  })

//  console.log("----------------------Context Fixture----------------");

//  test("Context Fixture" ,async({context})=>{
//     let page1 = await context.newPage()
//     await page1.goto("https://www.instagram.com/")
    
//     let page2 =await context.newPage()
//     await page2 .goto ("https://demowebshop.tricentis.com/");
//     await page2.waitForTimeout(3000)
//  })

 console.log("----------------------Browser Name---------------");

 test ("BrowserName fixture", async({browserName,page})=>{
   
    await page.goto(("https://www.instagram.com/"))
   console.log(browserName);
   

 })