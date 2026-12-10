

import {Locator, expect , test} from '@playwright/test'


// program without assertion method
test("testwithou assertion" , async({page})=>{

        await page.goto("https://demowebshop.tricentis.com/");
        let actualresult = page.url()

        let expectedresult = "https://www.youtube.com/"

        if (actualresult ==expectedresult)
        {
                console.log("Pass");
                
        }
        else
        {

            console.log("Fail");
                
        }
    
})




// program with assertion method autoretrying assertion

// 1.

test.only("autoretryassertion" , async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");

    //tohaveurl

    //await expect(page).toHaveURL("https://www.saucedemo.com/")

    //tohavetitle

     await expect(page).toHaveTitle("Demo Web Shop")

    //tobevisible

    let logo= page.locator("[alt='Tricentis Demo Web Shop']")
    await expect (logo).toBeVisible()

    //tohavevalue

    let textfiled =  page.locator("//input[@id='small-searchterms']")
    await textfiled.fill("Snehal")
    await expect (textfiled).toHaveValue("Snehal")

    //tohavetext


    //tocontain

    //tohavescreenshot()
    await expect(page).toHaveScreenshot("demo.png")
})