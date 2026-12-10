

import {expect, Locator,test } from '@playwright/test'
import LoginPage from  "../Pages/Loginpage"
import data from "../Testdata/singledata.json"
import dontenv from "dotenv"
dontenv.config({override:true})


test("login+POM", async({page})=>{
let lp = new LoginPage(page)
await page.goto(process.env.URL!)
await lp.username.fill(process.env.USERNAME!)
await lp.password.fill(process.env.PASSWORD!)
await lp.loginbutton
})


test("login+POM+DDT", async({page})=>{
let lp = new LoginPage(page)
await page.goto(data.url)
await lp.username.fill(data.username)
await lp.password.fill(data.password)
await lp.loginbutton.click()

})

test("Login+Pom+ Method+DDT", async({page})=>{
let lp = new LoginPage(page);
await lp.loginmethod(data.url,data.username,data.password)
 
})