import { test } from "@playwright/test"

test('taking screen shot', async({page})=>{

    await page.goto('https://playwright.dev/');
    
    await page.screenshot({path:'screenshotFolder//'+Date.now()+'PlaywrightDev.png'});

    await page.getByRole('link',{name:'API'}).click();

    await page.screenshot({path:'screenshotFolder//'+Date.now()+'PlaywrightAPI.png'});

    await page.waitForTimeout(2000);

    await page.locator('(//a[@class="navbar__item navbar__link"])[2]').click();

    await page.screenshot({path:'screenshotFolder//'+Date.now()+'comunity.png'});


})