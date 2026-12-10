
import {expect, Locator, test} from '@playwright/test'

// test("getbyalt", async({page})=>{

//     await page.goto("https://demowebshop.tricentis.com/");
//     let logo = page.getByAltText("Tricentis Demo Web Shop", {exact :true});
//     await logo.isVisible()

// })


// //we can write in this way as well as above, we can use 
// test ("getbytext" ,async({page})=>{

//     await page.goto("https://demowebshop.tricentis.com/");
//     let text :Locator =page.getByText("Featured products")
//     await expect(text).toBeVisible()
// })

// //getbylabel method

// test ("gwtby label method", async({page})=>{
//       await page.goto ("https://demowebshop.tricentis.com/");

//       await page.getByRole("link" ,{name:'Log in'}).click()
//       await page.getByLabel("Email:").fill("abc@gmail.com")
//       await page.getByLabel("Password:").fill("welcome123")
//       page.waitForTimeout(3000)
//  })

// //getbyplaceholder method

// test ("gwtby placeholder method", async({page})=>{
//     await page.goto ("https://www.amazon.in/");
//     await page.getByPlaceholder("Search Amazon.in").fill("mobile")
//     page.waitForTimeout(2000)
// })

// getbytitle method

 test ("gwtby title method", async({page})=>{
     await page.goto ("https://demowebshop.tricentis.com/");
     let title =  await page.getByTitle("Show details for Build your own cheap computer").first().click;

     console.log("Printing the title ", title);
     
     page.waitForTimeout(3000)
 })

// //getbytestid method

// test.only ("gwtby testid method", async({page})=>{
//     await page.goto ("https://www.saucedemo.com/");
//     await page.getByTestId("username").fill("Snehal")
//     page.waitForTimeout(3000)
// })

