// Program To Use CSS Selectors

import { test, expect } from "@playwright/test";

test("Learn to use CSS selectors", async ({ page }) => {
  await page.goto("https://leaftaps.com/opentaps/control/main");

  await page.locator("#username").fill("demoCSR2");

  await page.locator("#password").fill("crmsfa");

  await page.locator(".decorativeSubmit").click();

  await page.locator("text=CRM/SFA").click();

  await page.getByRole("link", { name: "Leads" }).click();

  await page.getByRole("link", { name: "Create Lead" }).click();

  await page.waitForLoadState("domcontentloaded");

  const dropDown = page.locator("#createLeadForm_industryEnumId");
  const dropDownCount = await dropDown.count();
  console.log(dropDownCount);

  //for loop to iterate
  for (let i = 0; i < dropDownCount; i++) {
    let dropDownElement = await dropDown.nth(i).innerText();
    console.log(dropDownElement);
  }
});
