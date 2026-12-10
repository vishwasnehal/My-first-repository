
import {Locator, expect , test} from '@playwright/test'
test("Assignment4" , async({page})=>{

    await page.goto("https://demoapps.qspiders.com/ui?scenario=1 ")
    await page.locator("#name").click()
    await page.keyboard.press("Shift")
    await page.keyboard.press("G")
    await page.keyboard.press("A")

})

test.only("using capslock" , async({page})=>{

    await page.goto("https://demoapps.qspiders.com/ui?scenario=1 ")
    await page.locator("#name").click()
    await page.keyboard.insertText("snehal")
    await page.keyboard.press("CapsLock")
    

})