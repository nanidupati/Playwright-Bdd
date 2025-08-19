import { Given, When, Then } from "@cucumber/cucumber";
import { LoginwithNewtours } from "../../../pages/newtour_login.js";
import { chromium } from "@playwright/test";

let browser;
let page;
let loginPage;

Given('I navigate to login page', { timeout: 20000 }, async () => {
  browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  page = await context.newPage();
  loginPage = new LoginwithNewtours(page); // ✅ use after page created
  await page.goto('https://demo.guru99.com/test/newtours/index.php');
});

When('I put username {string} and password {string}', async (username, password) => {
  await loginPage.login(username, password);
  await browser.close();
});
