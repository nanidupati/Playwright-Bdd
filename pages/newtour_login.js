export class LoginwithNewtours{

    constructor(page){
        this.page=page;
        this.usernameInput =page.locator('//input[@name="userName"]');
        this.passwordInput = page.locator('//input[@name="password"]');
        this.submit = page.locator('//input[@name="submit"]');

    }

    
    async login(username,password){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.submit.click();

        }

       

}