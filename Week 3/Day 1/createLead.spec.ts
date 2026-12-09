// Program To Create Lead - TestSteps

import { test, expect } from '@playwright/test';

test ("create the leads",async({page})=>{

await page.goto("https://leaftaps.com/opentaps/control/main");

// enter username
await page.locator("#username").fill("Demosalesmanager");

// enter password
await page.locator("#password").fill("crmsfa");

//click login button
await page.locator(".decorativeSubmit").click();

// click on CRM/SFA logo
await page.locator("text=CRM/SFA").click();

// click on Leads link
await page.getByRole('link', { name: 'Leads' }).click();

//click on Create Lead
await page.getByRole('link', { name: 'Create Lead' }).click();

// enter company name
await page.locator("#createLeadForm_companyName").fill("Comcast");

// enter first name
await page.locator("#createLeadForm_firstNameLocal").fill("Shibi");

// enter last Name
await page.locator("#createLeadForm_lastNameLocal").fill("Siddharthan");

// enter salutation
await page.locator("#createLeadForm_personalTitle").fill("Mr");

// fill title
await page.locator("#createLeadForm_generalProfTitle").fill("Software Test Engineer");

//fill the annual revenue
await page.locator("#createLeadForm_annualRevenue").fill("800000");

//fill the department
await page.locator("#createLeadForm_departmentName").fill("Testing");

//fill the phone number
await page.locator("#createLeadForm_primaryPhoneNumber").fill("1234567890");

//click the create lead button
await page.locator(".smallSubmit").click();

})