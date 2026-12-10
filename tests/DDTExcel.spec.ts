


import {chromium, expect, test} from "@playwright/test"

import excel from "exceljs"
import path from "path"
import { readFile } from "xlsx"

// test ("Singlesetdata", async()=>{

// let book = new  excel.Workbook()
// await book.xlsx.readFile(path.join(__dirname,"../Testdata/data.xlsx"))
//     let sheet =book.getWorksheet("singledata")
//     let url = sheet!.getRow(2).getCell(1).toString()
//     let username = sheet!.getRow(2).getCell(2).toString()
//     let password = sheet!.getRow(2).getCell(3).toString()

//     //printing data in consol
//     console.log(url);
//     console.log(username);
//     console.log(password);
// })


// test ("Singlesetdatawith login", async({page})=>{

// let book = new  excel.Workbook()
// await book.xlsx.readFile(path.join(__dirname,"../Testdata/data.xlsx"))
//     let sheet =book.getWorksheet("singledata")
//     let url = sheet!.getRow(2).getCell(1).toString()
//     let username = sheet!.getRow(2).getCell(2).toString()
//     let password = sheet!.getRow(2).getCell(3).toString()

    
//    await page.goto("https://www.saucedemo.com/")
//    await page.locator("#user-name").fill (username)
//    await page.locator("#password").fill(password)
//    await page.locator("#login-button").click()
// })

//read the multiple data from Excel in application login

// const totalrow =4
// for (let row=2; row<=totalrow; row++)
// {

//   test(`multiple data in application ${row}`, async({page})=>{

//     let book =new excel.Workbook()
//     await book.xlsx.readFile(path.join(__dirname,"../Testdata/data.xlsx"))
//     let sheet = book.getWorksheet("multipledata")
//     let url = sheet!.getRow(row).getCell(1).toString
//     let username  = sheet!.getRow(row).getCell(2).text
//     let password = sheet!.getRow(row).getCell(3).text
//     await page.goto("https://www.saucedemo.com/");
//     await page.locator("#user-name").fill (username);
//     await page.locator("#password").fill(password);
//     await page.locator("#login-button").click();

//   })


// }


//   const totalrow = 4
//   for (let row =2 ;row<=totalrow; row++)
    
//   {
//      test(`multipledata ${row}`,async({page})=>{
//     let book = new excel.Workbook()
//     await book.xlsx.readFile(path.join(__dirname,"../Testdata/data.xlsx"))
//     let sheet = book.getWorksheet("multipledata")
//     let url = sheet!.getRow(row).getCell(1).toString()
//     let username = sheet!.getRow(row).getCell(2).toString()
//     let password = sheet!.getRow(row).getCell(3).toString()

//      //printing data in consol
//      console.log(url);
//      console.log(username);
//      console.log(password);

//      })
//  }



//writing the data to excel

// test("write data to excel", async({page})=>{
//  let book = new excel.Workbook()
//  await book.xlsx.readFile(path.join(__dirname,"../Testdata/data.xlsx"))
// let sheet =book.getWorksheet("sheet1")
// if(!sheet)
    
// {

//     sheet =book.addWorksheet("sheet1")
// }
//     sheet!.getRow(1).getCell(1).value="playwright"
//     await book.xlsx.writeFile(path.join(__dirname,"../Testdata/data.xlsx"))

//  })


// Reading data from application and storing into excel

test("write the data back to excel from application" ,async({page})=>{

  let book = new excel.Workbook()
  await book.xlsx.readFile(path.join(__dirname,"../Testdata/data.xlsx"))
  let sheet = book.getWorksheet("sheet2")
  if(!sheet)
  {

     sheet =book.addWorksheet("sheeet2")
  }
    await page.goto("https://www.amazon.in/")

    await page.locator("#twotabsearchtextbox").fill("books")
    await page.locator("//div[@role='row']").first().waitFor()
    let data = await page.locator("//div[@role='row']").allTextContents()

    for (let i=1; i<data.length; i++)
    {

      sheet!.getRow(i).getCell(1).value=data[i]
    }

await book.xlsx.writeFile(path.join(__dirname,"../Testdata/data.xlsx"))

})