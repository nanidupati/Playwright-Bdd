
import {test} from "@playwright/test"

test('Test 1',async ({page})=>{


    await page.goto('https://o2.openmrs.org/openmrs/coreapps/findpatient/findPatient.page?app=coreapps.findPatient');

  });