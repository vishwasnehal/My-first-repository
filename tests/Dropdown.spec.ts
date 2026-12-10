
import {Locator, expect , test} from '@playwright/test'
test("multiselect drop down" , async({page})=>{

    //By value

    await page.goto("https://demoapps.qspiders.com/ui/dropdown/multiSelect?sublist=1")
    let mutiselect=page.locator("#select-multiple-native") 
    // await mutiselect.selectOption([{value:'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops'}, 
    //                              {value:'Mens Casual Premium Slim Fit T-Shirts '}, 
    //                              {value:'Mens Cotton Jacket'} ]) 
    //                             await page.waitForTimeout(2000)


   //By label
    await mutiselect.selectOption([{label:'Fjallraven - Foldsac...'},
                             {label :'Mens Cotton Jacket...'},
                             {label :'Mens Casual Slim Fit...'}])

                               await page.waitForTimeout(2000)
})


test("Custom drop down" , async({page})=>{

await page.goto("https://demoqa.com/select-menu")
await page.locator("#selectOne").click()
await page.locator("//div [text()='Mr.']").click()
await page.waitForTimeout(2000)

})


