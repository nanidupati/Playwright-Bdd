



export class RegisterPage {
  constructor(page) {
    this.page = page;
    this.registerLink = page.locator('a[href*="register.htm"]');

    this.firstnameField = page.locator('(//input[@type="text"])[2]');
    this.lastnameField = page.locator('(//input[@type="text"])[3]');
    this.addressField = page.locator('(//input[@type="text"])[4]');
    this.cityField = page.locator('(//input[@type="text"])[5]');
    this.stateField = page.locator('(//input[@type="text"])[6]');
    this.zipcodefield = page.locator('(//input[@type="text"])[7]');
    this.pohoneNo = page.locator('(//input[@type="text"])[8]');
    this.ssnField = page.locator('(//input[@type="text"])[9]');
    this.usernameField = page.locator('(//input[@type="text"])[10]');
    this.passwordField = page.locator('(//input[@type="password"])[2]');
    this.confirm = page.locator('(//input[@type="password"])[3]');
    this.register = page.locator('(//input[@type="submit"])[2]');
  }

  async goto() {
    await this.registerLink.click();
    await this.page.waitForSelector('(//input[@type="text"])[2]', { timeout: 10000 });
  }

  async userdetailes(data) {
    await this.firstnameField.fill(data.firstName);
    await this.lastnameField.fill(data.lastName);
    await this.addressField.fill(data.address);
    await this.cityField.fill(data.city);
    await this.stateField.fill(data.state);
    await this.zipcodefield.fill(data.zipcode);
    await this.pohoneNo.fill(data.phone);
    await this.ssnField.fill(data.ssn);
    await this.usernameField.fill(data.username);
    await this.passwordField.fill(data.password);
    await this.confirm.fill(data.confirmpwd);
    await this.register.click();
  }
}
