

import {chromium, expect, test} from "@playwright/test"

import data from "../Testdata/register.json"

test ("Assignment8", async({page})=>{

    let  First_Name          = data["First Name"]
    let Last_Name            = data["Last Name"]
    let Email                = data.Email
    let Mobilenumber         = data.Mobile
    let Date_of_Birth        = data["Date of Birth"]
    const Subjects           = data.Subjects
    let hobby : string[] =  data.Hobbies
    //let Picture            = data.Picture
    let current_address      = data["Current Address"]
    let State                = data.State
    let city                 = data.City
  
    
   
    await page.goto("https://demoqa.com/automation-practice-form ")
    await page.locator("#firstName").fill(First_Name)
    await page.locator("#lastName").fill(Last_Name)
    await page.locator("#userEmail").fill(Email)

//Gender
    await page.getByText(data.Gender,{exact:true}).click()
 
 //Mobile number
    await page.locator("#userNumber").fill(Mobilenumber)

//Date of birth
    await page.locator("#dateOfBirthInput").fill(Date_of_Birth)

//Subject
    await page.locator("#subjectsInput").fill(Subjects);
    await page.keyboard.press("Enter");

//Hobbies
    await page.getByText(hobby[0], { exact: true }).click();
    await page.getByText(hobby[1], { exact: true }).click();
    await page.getByText(hobby[2], { exact: true }).click();
//Picture upload

//await page.locator("#uploadPicture")

//Current Adress
await page.locator("#currentAddress").fill(current_address)

//State selection
await page.locator("#react-select-3-input").fill(State)
await page.getByText(data.State,{ exact: true }).click()

//City selection
await page.locator("#react-select-4-input").fill(city);
await page.getByText(data.City, { exact: true }).click();


await page.locator("#submit").click()

})