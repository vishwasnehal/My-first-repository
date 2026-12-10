
import {test} from "@playwright/test";

// test("test1", ()=>{

//    console.log("test1 executed");
// })
// test.skip("test2",()=>{
//    console.log("test2 executed");

// })
// test.only("test3",()=>{
//    console.log("test3 executed");

// })

test.fail("annotationfail", async({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");

})

test.fixme("annotationfixme", async({page})=>{

    await page.goto("https://demowebsho.tricentis.com/");

})

test("annotationslow",async({page})=>{
    
    test.slow()
     console.log(test.info().timeout);
    await page.goto("https://www.instagram.com/");

})

test("settimeoutannotation",async({page})=>{

    test.setTimeout(6000)
    console.log(test.info().timeout);
    await page.goto("https://demowebshop.tricentis.com/");
    
})
