
import {expect, Locator, test} from '@playwright/test'
import path from "path"
test("FileUpload" , async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    //[1] From local system uploading the single file

    //await page.locator("#singleFileInput").setInputFiles("C:/Users/Snehal/Documents/Snehal/Playwright Testing Course/Playwright/Playwright Notes/Assertion.pdf")
    //await page.locator("//button[text()='Upload Single File']").click()
   // await expect (page.locator("#singleFileStatus")).toContainText("Assertion.pdf")
    //await page.waitForTimeout(2000)

    //[2] From local system uploading the multiple file

    //  await page.locator("#multipleFilesInput").setInputFiles(["C:/Users/Snehal/Documents/Snehal/Playwright Testing Course/Playwright/Playwright Notes/Assertion.pdf",
    //  "C:/Users/Snehal/Documents/Snehal/Playwright Testing Course/Playwright/Playwright Notes/Wait.pdf"])

    //  await page.locator("//button[text()='Upload Multiple Files']").click()
    //  await expect (page.locator("#multipleFilesStatus")).toHaveText(/Assertion\.pdf[\s\S]*Wait\.pdf/)

    //[3] From project uploading the single file
    await page.locator("#singleFileInput").setInputFiles("[path.join(__dirname,"../uploadfiles/Cover Letter .txt")]")C:\Users\Snehal\Desktop\Playwright\.github\workflows\uploadfiles
    await page.locator("//button[text()='Upload Single File']").click()
    await expect (page.locator("#singleFileStatus")).toContainText("Cover Letter .txt")
    //await page.waitForTimeout(2000)

    //remove 
await page.locator("#multipleFilesInput").setInputFiles([])
await page.locator("//button[text()='Upload Multiple Files']").click()
await expect(page.locator("#multipleFilesStatus")).toHaveText("No files selected.")
    
}) 

