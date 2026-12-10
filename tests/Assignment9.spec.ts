
import {chromium, expect, test} from "@playwright/test"

test("Outside Assignment", async({page})=>{

   // await page.goto("https://testkru.com/Elements/TextFields")
    // let pagetitle =await page.title()
    // console.log(pagetitle);
    
    // const lastname = await page.getByPlaceholder("Enter your last name...")
    // let result = await lastname.getAttribute("placeholder")
    // console.log(result);
    

//    // Find the button with getByRole(), using the button role and its visible text as the accessible name
// Print its id attribute, read with getAttribute()
// Print whether it is enabled using isEnabled()

    await page.goto("https://testkru.com/Elements/Buttons")
    let button= await page.getByRole("button",{name:"Left click on me"})

    let idvalue = await button.getAttribute("id")
    console.log(idvalue);

    let status  = await button.isEnabled()
    console.log(status);
    
    
})