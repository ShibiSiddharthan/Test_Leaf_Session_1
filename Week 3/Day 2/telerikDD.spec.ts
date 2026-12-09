// Program To Use Telerik Dropdown List

import{test,expect} from "@playwright/test";

test("Telerik Dropdown List",async({page})=>{

await page.goto("https://www.telerik.com/contact")

//Select the first dropdown option, General Inquiries, using Value.
await page.locator("#Dropdown-1").selectOption({value:"General Inquiries"})

//Select the second dropdown option, DevCraft, using Label.
await page.locator("#Dropdown-2").selectOption({label:"DevCraft"})

//Select the third dropdown option, Afghanistan, using Index.
await page.locator(".js-country-field").selectOption({index:2})

//Verify that all three dropdowns display the expected selections.
await expect(page.locator("#Dropdown-1")).toHaveValue("General Inquiries");
await expect(page.locator("#Dropdown-2")).toHaveValue("DevCraft");
await expect(page.locator(".js-country-field")).toHaveValue("Afghanistan");

//take screenshot of the page after selecting the dropdown options
await page.screenshot({path:"screenshots/telerikDD.png",fullPage:true})

})