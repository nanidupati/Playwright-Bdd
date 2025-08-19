import { test } from "@playwright/test";
import { SweetHome } from "../pages/Home_sweet";
import sweetdata from "../fixtures/sweetdata.json"assert { type: 'json' };

test("sweet candy shop data driven", async ({ page }) => {
  const sweet = new SweetHome(page);
  await sweet.openurl();
  await page.waitForTimeout(2000);
  await sweet.byesweets();

  await sweet.userdetailes(sweetdata.billingDetails);
  await sweet.carddetailes(sweetdata.paymentDetails);

  // Optional: Validate successful checkout
  await page.waitForSelector("text=Thank you for your purchase", { timeout: 5000 });
});
