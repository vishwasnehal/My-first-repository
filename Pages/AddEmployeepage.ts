
import {Page, Locator} from "@playwright/test"
class AddEmployee{
    page:Page;
    firstname: Locator;
    lastname: Locator;
    savebutton: Locator;
    assertion : Locator;
  

    constructor(page:Page)
    {
        this.page=page;
        this.firstname =page.locator(".oxd-input.oxd-input--active.orangehrm-firstname")
        this.lastname =page.locator(".oxd-input.oxd-input--active.orangehrm-lastname")
        this.savebutton =page.locator ("//button[@type='submit']")
        this.assertion =page.locator ("//h6[text() ='Add Employee']")

    }
    async addemployee(firstname:string , lastname:string)
    {
        await this.firstname.fill(firstname)
        await this.lastname.fill(lastname)
        await this.savebutton.click()
    }

}
export default AddEmployee