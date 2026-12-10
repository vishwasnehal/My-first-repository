

import {expect, Locator, test} from '@playwright/test'
import path from "path"
import fs from "fs"

test("FileUpload" , async({page})=>{

await page.goto("https://demoapps.qspiders.com/ui/download?sublist=0")
await page.locator("#writeArea").fill("I am downloading the file")
await page.waitForTimeout(2000)
let [downloadfile] = await Promise.all([

        page.waitForEvent('download'),
        page.locator("#downloadButton").click()
])

   console.log((await downloadfile.path()));
   console.log(downloadfile.suggestedFilename());
     

//How to store the file in download folder
        //  let downloadfolder = "C:/Users/Snehal/Desktop/Playwright/downloadfolder"
        //  let filename = downloadfile.suggestedFilename()
        // await downloadfile.saveAs(path.join(downloadfolder,filename))

// //local system
     let downloadfolder = "C:/Users/Snehal/Downloads"
       let filename = downloadfile.suggestedFilename()
       await downloadfile.saveAs(path.join(downloadfolder,filename))


//Read text from file

        let file =path.join(downloadfolder,filename)
        let data = fs.readFileSync(file, 'utf-8')
        await expect (data).toContain("I am downloading the file")
        

})