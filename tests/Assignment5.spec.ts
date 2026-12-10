

import {Locator, expect , test} from '@playwright/test'
test("Assignment5 testcase1 " , async({page})=>{

    await page.goto("https://automationexercise.com/products")
    await page.locator ("//div[@class='single-products']").first().hover()
    await page.locator ("//a[@class ='btn btn-default add-to-cart']").first().click()
    await page.getByText ("Your product has been added to cart.").isVisible()
    await page.waitForTimeout(2000)

})


test.only("Assignment5 testcase2", async ({ page }) => {

    
    await page.goto("https://www.easemytrip.com");
    await page.getByText("Departure Date", { exact: true }).click();
    await page.getByText ("February 2027").isVisible()
    await page.getByText("3", { exact: true }).click();

});