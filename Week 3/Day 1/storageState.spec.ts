// Program To Store the state of the browser - TestSteps

import { test, expect } from "@playwright/test";

test("Store browser state", async ({ page }) => {
  await page.goto("https://leaftaps.com/opentaps/control/main");

  await page.locator("#username").fill("demoCSR2");

  await page.locator("#password").fill("crmsfa");

  await page.locator(".decorativeSubmit").click();

  await page.context().storageState({ path: "utils/leaftaps.json" });
});
