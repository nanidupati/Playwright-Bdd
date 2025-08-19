import { Given, When } from "@cucumber/cucumber";
import { chromium } from "@playwright/test";
import { BakApplication } from "../../../pages/paraBank.js";
import { RegisterPage } from "../../../pages/parabankRegister.js";
import { readExcelRow } from "../../../utils/excelparaReader.js";

let browser, context, page;
let bankApp, registerPage;

Given("I open the Parabank application", { timeout: 60000 }, async () => {
  browser = await chromium.launch({ headless: false });
  context = await browser.newContext();
  page = await context.newPage();
  await page.goto("https://parabank.parasoft.com/parabank/index.htm", { timeout: 60000 });
  await page.waitForSelector('input[name="username"]');
  bankApp = new BakApplication(page);
});


Given("I register with valid details", async () => {
  const userData = await readExcelRow("data/uploadData.xlsx", 0); // Sheet1
  console.log("💡 Excel User Data:", userData); // Add this line
  registerPage = new RegisterPage(page);
  await registerPage.goto();
  await registerPage.userdetailes(userData);
});

Given("I enter username {string} and password {string}",{ timeout: 60000 }, async (username, password) => {
  await bankApp.Login(username, password);
});

Given("I open a new account", async () => {
  await bankApp.opennewACC();
});

Given("I transfer funds to the new account",{ timeout: 15000 }, async () => {
  await bankApp.TransferFunds();
});

Given("I check the Accounts Overview",{ timeout: 15000 }, async () => {
  await bankApp.AccountOverview();
});

When("I check Account Activity",{ timeout: 20000 },  async () => {
  await bankApp.AccountActivity();
});
