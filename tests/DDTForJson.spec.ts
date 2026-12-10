

import {chromium, expect, test} from "@playwright/test"

import data from "../Testdata/test.json"

test ("Singlesetdata", async({page})=>{

    console.log(data.url)
    console.log(data.username)
    console.log(data.password)
    console.log(data.assertation)

})

//not printing wanted to store 

test ("saucelabloginwithsinglesetofdata",async({page})=>{

let Url = data.url
let Username = data.username
let Password = data.password
let Assertation = data.assertation
await page .goto(Url)
await page.locator("#user-name").fill (Username)
await page.locator("#password").fill(Password)
await page.locator("#login-button").click()
await expect(page).toHaveURL(Assertation)
})



for (const d of multipledata)
{

    test.only(`multipledata ${d.id}`,async({page}=>
    console.log(d.url)
    console.log(d.username)
    console.log(d.password)
    console.log(d.assertation)

}
