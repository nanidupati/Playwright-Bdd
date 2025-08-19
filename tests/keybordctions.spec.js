import {test} from "@playwright/test"

test('Mouse',async ({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.locator('#name').fill('Hanu');
    
    await page.keyboard.press('Tab')
    await page.keyboard.type('hanu@gamil.com');
   
    await page.waitForTimeout(3000)
    await page.keyboard.press('Control+A+C');
    await page.waitForTimeout(3000)

    await page.keyboard.press('Tab');
    await page.keyboard.type('9876543210');

    await page.keyboard.press('Tab');
    await page.keyboard.press('Control+C');


    const keyaction = await page.locator('#textarea');

    keyaction.press('Control+A')
    await page.waitForTimeout(3000)
    keyaction.press('Control+X')
    await page.waitForTimeout(3000)
    keyaction.press('Control+V')
    await page.waitForTimeout(3000)

    keyaction.press('ArrowLeft+ArrowLeft+ArrowLeft');
    await page.waitForTimeout(3000)
    keyaction.press('Z')
    await page.waitForTimeout(3000)


    await page.keyboard.press('PageDown')
    await page.keyboard.press('PageUp')








})