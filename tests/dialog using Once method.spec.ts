
import {Locator, expect , test} from '@playwright/test'
test("iframe" , async({page})=>{
await page.goto ("https://testautomationpractice.blogspot.com/")


page.once('dialog',(dialog)=>{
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
    else if (dialog.type ()=="prompt")

    {
        expect(dialog.message()).toContain("please enter your name")
        expect(dialog.defaultValue()).toContain("Harry Potter")
        dialog.accept("Snehal")
    }
})

//Simple alert 
await page.locator("#alertBtn").click()

//confirm alert
await page.locator("#confirmBtn").click()
await expect.soft(page.locator("#demo")).toContainText("You pressed cancel")

//prompt alert
await page.locator("#promptBtn").click()
await expect.soft(page.locator("#demo")).toContainText("You enter name ")
})