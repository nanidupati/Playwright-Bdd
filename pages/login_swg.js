import { expect } from "@playwright/test";

export class Login {

       constructor(page){
         this.page =page;

         this.usrerinput = page.locator('#user-name');
         this.passwordinput = page.locator('#password');
         this.submit = page.locator('#login-button');

         this.logoText =page.locator('.app_logo');
       }

       async openUrl(){
        await this.page.goto('https://www.saucedemo.com/');

       }

       async login(username,password){

        await this.usrerinput.fill(username);
        await this.passwordinput.fill(password);
        await this.submit.click();
       }
       async verifyText(){
        await expect(this.logoText).toHaveText('Swag Labs');
      }

}