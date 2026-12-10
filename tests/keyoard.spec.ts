
import {Locator, expect , test} from '@playwright/test'
test("Keyboard action" , async({page})=>{

    await page.goto("https://demoapps.qspiders.com/ui?scenario=1 ")

    //using the type 
    await page.locator("#name").click()
   // await page.keyboard.type("Snehal")  // using type method
      await page.keyboard.insertText("Gatha")  // using insertext method
      await page.waitForTimeout(3000)

    //using press method 
    await page.keyboard.press("Control+A")
    await page.keyboard.press("Control+C")
    await page.keyboard.press("Tab")
    await page.keyboard.press("Control+V")

     //using down method 

     await page.keyboard.down("Tab")
     await page.keyboard.up("Tab")
     await page.keyboard.insertText("Vihan@123")

})