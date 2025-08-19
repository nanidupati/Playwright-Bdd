export class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameField = page.locator('#username');
        this.passwordField = page.locator('#password');
        this.locationSelect = page.locator('#sessionLocation');
        this.loginButton = page.locator('#loginButton');
    }

    async navigateToLogin() {
        await this.page.goto('https://o2.openmrs.org/openmrs/login.htm');
    }

    async login(username, password, location) {
        await this.usernameField.fill(username);
        await this.passwordField.fill(password);
        await this.locationSelect.selectOption({ label: location });
        await this.loginButton.click();
    }
}
