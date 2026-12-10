import { expect, test} from "@playwright/test";
import Register from "../Pages/Register";
import data from "../Testdata/register.json"

test("üploadfile", async({page})=>{

let RP = new Register(page)
await RP.launchUrl(data.url)
await RP.enterdetails(data.firstname,data.lastname,data["mailto:email"])
await RP.selectgender(data.gender)
await RP.enterphonenumber(data.phonenumber)
await RP.selectdate(data.year,data.month)
await RP.subjectdetails(data.subject)
await RP.selectHobbies(data.hobbies)
await RP.File(data.file)
await RP.entercurrentaddress(data.currentaddress)
await RP.selectstateandcity(data.state,data.city)


})

