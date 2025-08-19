import { PatientPage } from '../../../pages/PatientPage.js';
import '../../../support/world.js'; 
import "../../../support/hooks.js"

import { When, Then } from '@cucumber/cucumber';

When('I search for patient {string}', async function (patientName) {
    this.patientPage = new PatientPage(this.page);
    await this.patientPage.searchPatient(patientName);
});

Then('I should see patient {string} in results', async function (expectedName) {
    await this.patientPage.verifyPatientFound(expectedName);
});
