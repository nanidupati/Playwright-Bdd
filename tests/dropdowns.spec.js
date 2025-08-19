import {test} from "@playwright/test"

test('Dropdowns',async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.locator('#country').selectOption('India');
    await page.waitForTimeout(3000)

    

    await page.locator('#colors').selectOption('Red','Blue');
        await page.waitForTimeout(3000)
            await page.locator('#colors').selectOption('Blue');

            await page.waitForTimeout(3000)

})


test('Botstrap Dropdowns',async({page})=>{

    await page.goto('https://practice.expandtesting.com/dropdown');


       await page .locator('#dropdownMenuButton').click();
              await page.waitForTimeout(3000)

       await page.locator('(//a[@class="dropdown-item"])[6]').click();
       await page.waitForTimeout(3000)

})



test('Auto Suggest Dropdowns',async({page})=>{

    await page.goto('https://www.flipkart.com/');


       await page.locator('[type="text"]').fill('Rice Cooker');


})