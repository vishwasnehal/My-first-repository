
import {Locator, expect , test} from '@playwright/test'


test("iframe" , async({page})=>{
await page.goto ("https://ui.vision/demo/webtest/frames/")

//1 First method using URL

//let frame1 = await page.frame({url : 'https://ui.vision/demo/webtest/frames/frame_1'})
//await frame1!.locator("[name ='mytext1']").fill("Snehal")


//2 Second method using frame locator

//let frame2 = await page.frameLocator("//frame[@src='frame_1.html']")
//await frame2.locator("[name ='mytext1']").fill("Gatha")


//3 Third method using contentframe

let frame3 = await page.locator("//frame[@src='frame_1.html']").contentFrame()
await frame3.locator("[name ='mytext1']").fill("Vihan")

})



test("Nested Frame" , async({page})=>{
await page.goto ("https://ui.vision/demo/webtest/frames/")

let frame1 = await page.frame({url : 'https://ui.vision/demo/webtest/frames/frame_1'})
await frame1!.locator("[name ='mytext1']").fill("Snehal")

let frame2 = await page.frameLocator("//frame[@src='frame_2.html']")
await frame2.locator("[name='mytext2']").fill("Gatha")

let frame3 = await page.frameLocator("//frame[@src='frame_3.html']")
await frame3.locator("[name='mytext3']").fill("Vihan")

let frame4 = await page.frameLocator("//frame[@src='frame_4.html']")
await frame4.locator("[name='mytext4']").fill("Vedant")


})

test.only("Nested Frame 2" , async({page})=>{
await page.goto ("https://ui.vision/demo/webtest/frames/")

let parentframe = await page.frameLocator ("//frame[@src='frame_3.html']")
let childframe = parentframe.frameLocator("//iframe")
let radiobutton = childframe.locator("//span[text()='I am a human']/../../..//div[@class='AB7Lab Id5V1']")
await radiobutton.check()
await page.waitForTimeout(2000)
await expect(radiobutton).toBeChecked()

})

