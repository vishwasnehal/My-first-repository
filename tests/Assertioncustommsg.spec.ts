
import {expect, Locator, test} from '@playwright/test'

test("custom assertion", async({page})=>{

 await page.goto("https://demowebshop.tricentis.com/");

 // t0haveurl only exact match not partial match
 await expect(page, 'page URL is incorrect').toHaveURL("https://demowebshop.tricentis.com/")


 // tohavetitle only exact match not partial match
await expect(page, 'page title is incorrect').toHaveTitle("Demo Shop", {timeout:2000})

let text = await page.getByRole("link", {name :'Register'}).textContent()
expect(text, 'text is not matching').toBe("Register")

})