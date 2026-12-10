
import {expect, Locator, test} from '@playwright/test'


//in mouse click and hold method
test("click and hold",async ({page})=>{
 await page.goto ("https://demoapps.qspiders.com/ui/clickHold?sublist=0")
  let circle = await page.locator("#circle").boundingBox()
  await page.mouse.move(circle!.x + circle! .width/2,circle!.y + circle!.height/2)
  await page.mouse.down()
  await page.waitForTimeout(2000)
  await page.mouse.up()

})



//in mouse Drag and Drop using locator based method
test("Drag and Drop",async ({page})=>{
 await page.goto ("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
  let source = page.locator("//div[text()='Mobile Charger']")
  let target = page.locator("//div[text()='Mobile Accessories']/parent::div")
  await source.dragTo(target)
  await page.waitForTimeout(2000)
  
})


//drag and drop using mouse action 

test("Drag and Drop method 2",async ({page})=>{
 await page.goto ("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
 let box = await page.locator("//div[text()='Mobile Charger']").boundingBox()
 await page.mouse.move(box!.x + box! .width/2,box!.y + box!.height/2)
 await page.mouse.down()
 let target =  await page.locator("//div[text()='Mobile Accessories']/parent::div").boundingBox()
 await page.mouse.move(target!.x + target! .width/2,target!.y + target!.height/2)
 await page.mouse.up()
 await page.waitForTimeout(2000)

})

//drag and drop using mouse hover

test("Drag and Drop method 3",async ({page})=>{
 await page.goto ("https://demoapps.qspiders.com/ui/dragDrop/dragToCorrect?sublist=2")
 let box = await page.locator("//div[text()='Mobile Charger']").hover()
 await page.mouse.down()
 let target =  await page.locator("//div[text()='Mobile Accessories']/parent::div").hover()
 await page.mouse.up()
 await page.waitForTimeout(2000)

})

//scrolling using the mouse class
test("Scrolling using locator",async ({page})=>{
 await page.goto ("https://demoapps.qspiders.com/ui/scroll/newTabVertical ")
 await page.mouse.wheel(0,1000)
 await page.waitForTimeout(2000)
 await page.mouse.wheel(0,-500)


})

//scrolling using the locator based
test.only("Scrolling using mouse class",async ({page})=>{
 await page.goto ("https://doodles.google/")
 await page.locator("#monthDropdown").scrollIntoViewIfNeeded()
 await page.waitForTimeout(2000)


})