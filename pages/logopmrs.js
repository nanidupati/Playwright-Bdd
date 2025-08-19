export class LoginPageUser {
  constructor(page) {
    this.page = page;
    this.usernameField = '#username';
    this.passwordField = '#password';
    this.locationSelect = '#sessionLocation';
    this.loginButton = '#loginButton';
  }

  async gotoLoginPage() {
    await this.page.goto('https://o2.openmrs.org/openmrs/login.htm');
  }

  async login(username, password, location) {
    await this.page.fill(this.usernameField, username);
    await this.page.fill(this.passwordField, password);
    await this.page.selectOption(this.locationSelect, { label: location });
    await this.page.click(this.loginButton);
    await this.page.waitForURL(/home\.page/);
  }
}
