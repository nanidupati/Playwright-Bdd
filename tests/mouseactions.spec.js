import {test} from "@playwright/test"

test('Moue Handling',async ({page})=>{

    await page.goto('https://testpages.eviltester.com/styled/drag-drop-javascript.html')
 
    await page.locator('#draggable1').dragTo(page.locator('#droppable1'));

    await page.locator('#draggable2').dragTo(page.locator('#droppable2'));
        await page.waitForTimeout(5000)

})


test.only('Moue Double Click',async ({page})=>{

    await page.goto('https://testpages.eviltester.com/styled/drag-drop-javascript.html')
 
    // await page.locator('//a[text()="Compendium Developments"]').hover();
    //     await page.waitForTimeout(5000)

        await page.locator('//a[text()="Compendium Developments"]').dblclick();
        await page.waitForTimeout(5000)


})