

import  {expect, Locator, test} from '@playwright/test'

test("Xpathbysurround", async({page})=>{

    await page.goto("https://www.easemytrip.com/flights.html")
    await page.locator("//input[@id='ddate']").click();
    let date=  await page.locator("//div[text() ='Oct 2026'] /../..//li[@id='fiv_2_27/10/2026']");
    console.log("Departure date : " ,date);
    await page.waitForTimeout(2000)

})