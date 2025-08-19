import { Given, When, Then,setDefaultTimeout } from "@cucumber/cucumber";
import { chromium } from '@playwright/test';
import { AccountSummary } from "../../../pages/altroAccsummery.js";
setDefaultTimeout(60 * 1000);
let page, browser;
let accountSummary;


When('I open the url', async function () {
  browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  page = await context.newPage();
  accountSummary = new AccountSummary(page);
  await accountSummary.openurl();
});

// Top Navigation Tabs
Then('I should see the My Account tab', async()=> {
  await accountSummary.MYACCOUNT();
});

Then('I should see the Personal tab', async()=>  {
  await accountSummary.PERSONAL();
});

Then('I should see the Small Business tab', async()=>  {
  await accountSummary.SMALLBUSINESS();
});

Then('I should see the Inside Altoro Mutual tab', async()=>  {
  await accountSummary.INSIDEALTRO();
});

// Left-side Links
Then('I should see the View Account Summary link', async()=>  {
  await accountSummary.VIEWACC();
});

Then('I should see the View Recent Transactions link', async()=>  {
  await accountSummary.VIEWRECENTTRANSACTION();
});

Then('I should see the Transfer Funds link', async()=>  {
  await accountSummary.TRANSFERFUNDS();
});

Then('I should see the Search News Articles link', async()=>  {
  await accountSummary.SEARCHNEWS();
});

// Account Selection
When('I select an account from the dropdown', async()=>  {
  await accountSummary.SELECTDROP();
});

When('I click the Go button', async()=>  {
  await accountSummary.SELECTGO();
});

Then('I should see the Account History page', async()=>  {
  await accountSummary.ACCHISTORY();
});


