import { expect } from '@playwright/test';
export class Login{
    constructor(page){
        this.page = page;
        this.uName =page.locator('#uid');
        this.pwd =page.locator('#passw');
        this.submit = page.locator('//input[@value="Login"]');
        this.text = page.locator('h1')

    }

   async openaltro() {
  await this.page.goto('https://demo.testfire.net/login.jsp', {
    waitUntil: 'domcontentloaded',
    timeout: 20000
  });
}

    async userlogin(data){
        await this.uName.fill(data.Username);
        await this.pwd.fill(data.Password);
        await this.submit.click();
    }
    async textverify(){
        const heading = await this.text.textContent();
    console.log('Heading:', heading);
       // await expect (this.text).toHaveText('Hello Admin User');
    }
}
