

import { Locator, test,expect } from "@playwright/test"


// Example of fill() method
test("fill" ,async ({page})=>{

     await page.goto("https://demowebshop.tricentis.com/");
     await page.locator ("input#small-searchterms").fill("Mobile");
     await page.waitForTimeout (2000)
    await page.locator ("input#small-searchterms").fill("Laptop");

})

// Example of innertext() method

test("innertext" ,async ({page})=>{

     await page.goto("https://demowebshop.tricentis.com/");
     //let text:string = await page.locator("//h2[@class='product-title']/..//a[text()='$25 Virtual Gift Card']").innerText()
     //console.log(text);

    let alltext: Locator = page.locator(".product-title")
    //console.log(await alltext.nth(2).innerText());
    
    //using for loop

    let count = await alltext.count();
    for (let i =0 ; i<count; i++ )
    {
        console.log(await alltext.nth(i).innerText());
        
    }    
})


// Example of textcotent() method    

test("textcontent" ,async ({page})=>{

     await page.goto("https://demowebshop.tricentis.com/");
     //let text:string = await page.locator("//h2[@class='product-title']/..//a[text()='$25 Virtual Gift Card']").textContent()
    // console.log(text);

    let alltext: Locator = page.locator(".product-title")
    //console.log(await alltext.nth(2).textContent());
    
    //using for loop

    let count = await alltext.count();
    for (let i =0 ; i<count; i++ )
    {
        console.log(await alltext.nth(i).textContent());
        
    }    
})


// Example of allInnerText() method    
test("allInnerText" ,async ({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");
    let alltext:string[] =await page.locator(".product-title").allInnerTexts();
    console.log(alltext);
    await page.waitForTimeout (2000)
       
})

// Example of allTextcontent() method    
test("allTextcontent" ,async ({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");
    let alltext:string[] =await page.locator(".product-title").allTextContents();
    console.log(alltext);
    await page.waitForTimeout (2000)
       
})

// Example of inputvalue() method    
test("inputvalue" ,async ({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");
    let textfield =await page.locator("input#small-searchterms");
    await textfield.fill("Snehal Patil")
    console.log(await textfield.inputValue());
    
       
})


// Example of getattribute() method    

test("getattribute" ,async ({page})=>{
await page.goto("https://demowebshop.tricentis.com/");
let textfield =  page.locator("input#small-searchterms")
console.log(await textfield.getAttribute("type"));
console.log(await textfield.getAttribute("value"));
console.log(await textfield.getAttribute("class"));     
await page.waitForTimeout (2000)
})


// Example of all() method    

test.only("all" ,async ({page})=>{
await page.goto("https://demowebshop.tricentis.com/");

let product : Locator[] = await page.locator(".product-item").all()
for (let i of  product)
    console.log(await i.innerText());
await page.waitForTimeout (2000)
})