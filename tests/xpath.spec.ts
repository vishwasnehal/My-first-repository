
import  {expect, Locator, test} from '@playwright/test'


// XPATH by ATTRIBUTE

test("xpathbyattribute" , async({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.locator("//input[@name='username']").fill("Admin")
    await page.locator("//input[@name='password']").fill("admin123")
    await page.locator("//button[@type = 'submit']").click()
    await page.waitForTimeout(3000)
})

//XPATH BY CONTAINS 
test("xpathbycontains" , async({page})=>{

    await page.goto ("https://www.amazon.in/");
    await page.locator  ("//input[contains(@placeholder ,'Search Amazon.in')]").fill("iphone")
    await page.locator ("//input[contains(@id , 'submit-button')]").click();
    await page.locator ("//span[contains(text( ) , 'iPhone 16 128 GB: 5G Mobile Phone with Camera Control')]").first().click();
    await page.waitForTimeout(3000)
})

//XPATH BY MULTIPLE ATTRIBUTE using the logical operatore and /Or 

test("xpathbymultipleattribute" , async({page})=>{

    await page.goto ("https://en.wikipedia.org/wiki/Main_Page");
    await page.locator ("//input[@placeholder='Search Wikipedia' and @ title='Search Wikipedia [alt-f]']").fill("Hello");
    //await page.locator("").click()
    await page.waitForTimeout(3000)
})

//XPATH BY SURROUNDING ELEMENT

test("Xpathbysurrounding" ,async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator("//a[text()='$25 Virtual Gift Card']/../..//input[@value='Add to cart']").click();
    await page.waitForTimeout(3000)

})

//XPATH BY START With 

test("Xpathbystartswith", async({page})=>{

await page.goto ("https://www.amazon.in/");
await page.locator("//input[starts-with(@placeholder, 'Search')]").fill("iphone")
await page.locator("//input[starts-with(@id, 'nav-search')]").click();
await page.locator("//span[starts-with(text( ), 'iPhone 16 128 GB: 5G Mobile Phone with Camera Control, A18 Chip and a Big Boost in Battery Life. Works with AirPods; U')]")
await page.waitForTimeout(2000)

})

//XPATH BY index 

test("Xpathbyindex", async({page})=>{

await page.goto("https://demowebshop.tricentis.com/");
await page.locator("(//input[@value='Add to cart'])[4]").click();
await page.locator("(//input[@value='Add to cart']) [last()]").click();
await page.locator("(//input[@value='Add to cart'])[position()=3]").click();
await page.waitForTimeout(3000)

await page.locator("(//a[normalize-space(text())='Books'])[1]").click();
await page.waitForTimeout(3000)

})

//XPATH BY AXES 

test.only("Xpathbyaxes", async({page})=>{

await page.goto("https://demowebshop.tricentis.com/");
await page.locator("//input[@id='small-searchterms']").fill("laptop")
await page.locator("//input[@id='small-searchterms']/following-sibling::input").click();

await page.waitForTimeout(3000)

})

