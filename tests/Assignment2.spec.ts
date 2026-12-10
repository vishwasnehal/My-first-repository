
import {expect, Locator, test} from '@playwright/test'


test("alllinks" ,async ({page})=>{

     await page.goto("https://demowebshop.tricentis.com/");

       let list : Locator[] = await page.locator("//a").all()
        for (let i of list)
            console.log(await i.innerText());
        await page.waitForTimeout (2000)
   })


test("testcase2" ,async ({page})=>{

     await page.goto("https://www.saucedemo.com/");
        await page.locator("input#user-name ").fill("standard_user")
        await page.locator("input#password ").fill("secret_sauce")
        await page.locator("input#login-button").click()

        let list:Locator[] = await page.locator(".btn_inventory").all()

        for (let i of list)
            
            await i.click();
            console.log("clicking : ",list);
            await page.waitForTimeout (2000)
   })


   //testcase3[xpath by position] navigate to demowebshop locate all 6 productname print visible text 
  // only of last 2 product

test.only("Testcase3" , async({page})=>{

await page.goto("https://demowebshop.tricentis.com/")

let productlist = await page.locator(".product-title").all();

//console.log("printing the 4th product : " + await productlist [4].innerText())
//console.log("printing the last product : " + await productlist[5].innerText())

console.log("printing the last product : " + await productlist[productlist.length-1].innerText())
console.log("printing the second last product : " + await productlist[productlist.length-2].innerText())

await page.waitForTimeout(2000);
})

// another way to write the test case 3 
test("ass1",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/")
  let allproduct:Locator[]=await 
  page.locator("(//h2[@class='product-title'])[position()>4]").all()
  for(let a of allproduct){
    console.log(await a.innerText())
  }
}) 