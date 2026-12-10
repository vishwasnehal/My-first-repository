
import {Locator, expect , test} from '@playwright/test'
test("NewTab" , async({browser})=>{

let context = await browser.newContext()
let parentpage = await context.newPage()

await parentpage.goto ("https://testautomationpractice.blogspot.com/")
let [childtab] = await Promise.all([

    //context.waitForEvent('page'),
    context.waitForEvent('page'),
    parentpage.locator("//button[text()= 'New Tab']").click()
])
    await expect (childtab).toHaveURL("https://www.pavantestingtools.com/")
    console.log(childtab.url());
    console.log(await childtab.title());

})

test("NewTab 1" , async({browser})=>{

let context = await browser.newContext()
let parentpage = await context.newPage()

await parentpage.goto ("https://demoapps.qspiders.com/ui/browser/newTab?sublist=1")
        let [childtab] = await Promise.all([
        context.waitForEvent('page'),   
        parentpage.locator("//button[text() = 'view more']").first().click()
        ])

        let text = await childtab.locator("//h1[text()='Luxury Watch']").textContent()
        console.log(text);
        await expect (childtab.locator("//h1[text()='Luxury Watch']")).toHaveText("Luxury Watch")
           
    
})

test.only("NewWindow" , async({browser})=>{

let context = await browser.newContext()
let parentpage = await context.newPage()

await parentpage.goto ("https://demoapps.qspiders.com/ui/browser/newTab?sublist=1")

        let [childwindow] = await Promise.all([
        parentpage.waitForEvent('popup'),   
        parentpage.locator("//button[text() = 'view more']").first().click()
        ])

        await expect(childwindow).toHaveURL("https://demoapps.qspiders.com/ui/browser/product/1")
           
    
})
