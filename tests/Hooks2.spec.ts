
import { expect,test } from "@playwright/test";

test("Saucelabfullend to end test1", async({page})=>{

  await page.locator(".inventory_item").first()

  //adding the multiple item in cart
  let items =  page.locator(".inventory_item")
  let num_items = await items.count()
  console.log("number of items:- ",  +num_items);
  
   for (let i=0; i<num_items; i++){
                       
   await items.nth(i).locator(".btn.btn_primary.btn_small.btn_inventory").click()

   }

  await page.locator(".shopping_cart_link").click()
  await page.locator("#checkout").click()
  await page.locator("#first-name").fill("snehal")
  await page.locator("#last-name").fill("P")
  await page.locator("#postal-code").fill("410208")
  await page.locator("#continue").click()
  await page.locator("#finish").click()
  await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")

})

 test("Saucelabfullend to end test2", async({page})=>{
   
  // Select Price (low to high)
  // let option = await page.locator(".product_sort_container").allInnerTexts()
  await page.locator(".product_sort_container").selectOption({ label: "Price (low to high)" })

  //add the lowest item in cart
  await page.locator(".inventory_item").first().click()
  await page.locator(".btn.btn_primary.btn_small.btn_inventory").first().click()
    
})

test.beforeEach("navigate and login", async({page})=>{

    console.log("navigate and login--->beforeEach");
    await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard_user")
    await page.locator("#password").fill("secret_sauce")
    await page.locator("#login-button").click()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    
    
    })

test.afterEach("logout",async({page})=>{

      console.log("closing broswer and logout--->afterEach");
      await page.locator("#react-burger-menu-btn").click()
      await page.locator ("#logout_sidebar_link").click()

 })