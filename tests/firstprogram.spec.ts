
import {test,expect} from "@playwright/test"
test("verifyt hetitle of the application",async({page})=>{

    await page.goto("https://www.instagram.com/")
    await expect (page).toHaveTitle("Instagram")
    let titleofpage = await page.title();
    console.log(titleofpage);
    

})