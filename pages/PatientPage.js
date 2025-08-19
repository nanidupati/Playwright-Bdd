export class PatientPage {
    constructor(page) {
        this.page = page;
        this.findPatientApp = page.locator('a[href*="findpatient"]');
        this.searchBox = page.locator('#patient-search');
        this.patientNameCell = page.locator('table tbody tr td:nth-child(2)');
    }

    async searchPatient(name) {
        await this.findPatientApp.click();
        await this.searchBox.fill(name);
        await this.page.waitForTimeout(1000); // allow results to load
    }

    async verifyPatientFound(expectedName) {
        const actualName = await this.patientNameCell.first().innerText();
        if (!actualName.includes(expectedName)) {
            throw new Error(`Expected patient name "${expectedName}" but found "${actualName}"`);
        }
    }
}
