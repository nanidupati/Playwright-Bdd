import {test} from "@playwright/test"
import path from 'path';

test.skip('File Upload and Downlodads',async ({page})=>{

    await page.goto('https://testpages.eviltester.com/styled/file-upload-test.html');

    await page.locator('#fileinput').setInputFiles('fixtures/Infection_Control_Checklist_Physiotherapy.pdf')

    await page.waitForTimeout(3000);

    await page.locator('[for="itsanimage"]').click();

    await page.locator('.styled-click-button').click();

});

test.only('File Downlodads',async ({page})=>{

    await page.goto('https://testpages.eviltester.com/styled/download/download-via-js.html');

    const downloadPromise = page.waitForEvent('download');
    await page.locator('#server-fetch-uri-encoded').click();  
    const download = await  downloadPromise;
    const filePath = path.resolve('fixtures', download.suggestedFilename());
    await download.saveAs(filePath);

     console.log('✅ File downloaded to:', filePath);})