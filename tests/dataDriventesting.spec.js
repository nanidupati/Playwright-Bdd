import {test} from "@playwright/test"
import user from "../fixtures/user.json" assert { type: 'json' };
import login from "../fixtures/login.json"assert { type: 'json' };

test('Data driven testing',async ({page})=>{

    await page.goto('https://demoblaze.com/index.html');

    await page.locator('#login2').click();

    await page.locator('#loginusername').fill(user.username);
    await page.waitForTimeout(3000)
    await page.locator('#loginpassword').fill(user.password);
});

test.only('Data driven testing from Preactice site',async ({page})=>{

    await page.goto('https://practice.expandtesting.com/register');

    await page.locator('#username').fill(login.username);
    await page.locator("#password").fill(login.password);
    await page.locator('#confirmPassword').fill(login.confirmpwd);
    await page.locator('//button[text()="Register"]').click()
});