// Program To Skip Login - TestSteps

import { test, expect } from "@playwright/test";

test.use ({
    storageState: "utils/leafTaps.json"
})

test("Skip Login", async ({ page }) => {
    await page.goto("https://leaftaps.com/opentaps/control/login");
    await page.locator("text=CRM/SFA").click();
})