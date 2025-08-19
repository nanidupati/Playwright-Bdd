import '../../../support/world.js'; 
import "../../../support/hooks.js"

import { Given, When } from '@cucumber/cucumber';
import { LoginPage } from '../../../pages/LoginPage.js';

Given('I am on the OpenMRS login page', async function () {
    this.loginPage = new LoginPage(this.page);
    await this.loginPage.navigateToLogin();
});

When('I login as {string} with password {string} at location {string}', async function (username, password, location) {
    await this.loginPage.login(username, password, location);
});
