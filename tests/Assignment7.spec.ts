import {Locator, expect , test} from '@playwright/test'

test("Multiple window" , async({browser})=>{

let context = await browser.newContext()
let parentpage = await context.newPage()

await parentpage.goto ("https://www.shoppersstack.com/products_page/70")
        let [childwindow] = await Promise.all([
        parentpage.waitForEvent('popup'),   
        parentpage.locator("#compare").click()
        ])

        await parentpage.waitForTimeout(2000)
       
        let allwindow = context.pages()
        console.log(allwindow.length);
        console.log(allwindow[0].url())
        console.log(allwindow[1].url())
        console.log(allwindow[2].url())
        console.log(allwindow[3].url())
    
        for(const pw of allwindow){

            const title = await pw.title()
            if (title.includes("Online Shopping Site for Mobiles, Electronics,Furniture, Grocery, Lifestyles, Books & More. Best Offers!"))
                await pw.setViewportSize({width:1366 ,height:786})
                let searchfield = pw.locator("[placeholder = 'Search for Products, Brands and More']").first()
                 await searchfield.waitFor({ state:'visible'});
                await searchfield.fill("iphone")
                await expect (searchfield).toHaveValue("iphone")
         }

        })
    

