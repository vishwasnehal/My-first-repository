

import {Locator, expect , test} from '@playwright/test'
test("iframe" , async({page})=>{
await page.goto ("https://testautomationpractice.blogspot.com/")


page.on('dialog',(dialog)=>{
console.log(dialog.type())
console.log(dialog.message())
if (dialog.type()=="alert")

    {
        expect (dialog.message()).toContain("I am an alert box")
        dialog.accept()

    }
    else if (dialog.type()=="confirm")
        
    {
        expect(dialog.message()).toContain("press a button")
        dialog.accept()
    }
})

//Simple alert 
await page.locator("#alertBtn").click()

//confirm alert
//await page.locator("#confirmBtn").click()

//prompt alert
//await page.locator("#promptBtn").click()

})