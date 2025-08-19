import {test, expect} from "@playwright/test"

test.skip('Alert handling',async ({page})=>{


    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    await page.getByText('Click for JS Alert').click();

     page.on('dialog', async (dialog) =>{
        expect(dialog.message()).toBe('I am a JS Alert');

        expect(dialog.type()).toBe('alert');
        await dialog.accept();

     })
     await page.getByText('Click for JS Alert').click(); 
})


test.skip('Alert confirm',async ({page})=>{


    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    await page.getByText('Click for JS Confirm').click();

    page.on('dialog',async(dialog)=>{

        expect(dialog.message()).toBe('I am a JS Confirm');
        expect(dialog.type()).toBe('confirm');
        await dialog.dismiss();
    })

 await page.getByText('Click for JS Confirm').click(); 

 await page.waitForTimeout(3000);
})

test('Promt',async ({page})=>{


    await page.goto('https://testpages.eviltester.com/styled/alerts/alert-test.html');

    await page.locator('#promptexample').click();

    page.on('dialog',async (dialog)=>{



         page.on('dialog', async (dialog) => {
    expect(dialog.message()).toBe('I prompt you');
    expect(dialog.type()).toBe('prompt');
    await dialog.accept('Playwright'); // Enters text and clicks "OK"
  });
    })
    await page.waitForTimeout(3000);
    await page.getByText('I prompt you');
    await page.waitForTimeout(3000);
})



