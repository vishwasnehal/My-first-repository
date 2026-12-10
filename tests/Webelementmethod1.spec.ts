
import { Locator, test,expect } from "@playwright/test"


//Example of is editable method
test("iseditable " ,async ({page})=>{

     await page.goto("https://demowebshop.tricentis.com/");
     let inputfield =  await page.locator("input#small-searchterms")
     console.log(await inputfield.isEditable());
     
   })

//Example of is check and uncheck method
test("chck and uncheck " ,async ({page})=>{

     await page.goto("https://testautomationpractice.blogspot.com/");
     await page.locator("#female").check()
     await page.locator("#sunday").check()
     await page.locator("#saturday").check()
     await page.waitForTimeout (2000)
     await page.locator("#sunday").uncheck()
     await page.locator("#saturday").uncheck()
     await page.waitForTimeout (3000)
   })

//Example of ischecked method
test("ischecked " ,async ({page})=>{

     await page.goto("https://testautomationpractice.blogspot.com/");

     console.log(await page.locator("#female").isChecked()); //answer false
     await page.locator("#female").check()
     console.log(await page.locator("#female").isChecked()); //answer True
   })


//Example of waitfor method
test.only("waitfor " ,async ({page})=>{

     await page.goto("https://www.saucedemo.com//");
       
        await page.locator("input#user-name ").fill("standard_user")
        await page.locator("input#password ").fill("secret_sauce")
        await page.locator("input#login-button").click()
        let img = page.locator("[alt='Sauce Labs Backpack']")
        await page.locator("[alt='Sauce Labs Backpack']").waitFor({state:'visible' ,timeout:1000})
       console.log(await img.isVisible());
       
   })