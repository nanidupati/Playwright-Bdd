export class BakApplication{
    constructor(page){
        this.page =page;

        //Login detailes
        this.usernameInput = page.locator('input[name="username"]');
        this.passwordInput = page.locator('input[name="password"]');

        // this.usernameInput = page.locator('//input[@type="text"]');
        // this.passwordInput = page.locator('//input[@name="password"]');
        //this.loginbutton = page.locator('//input[@class="button"]');
        this.loginbutton = page.locator('//input[@class="button" and @value="Log In"]');


        //open new account
        this.newAccount = page.locator('//a[text()="Open New Account"]');
        this.acoountType =page.locator('(//select[@class="input"])[1]');
        this.openAcc  = page.locator('//input[@class="button"]');

       //transfer funds to new acc
       this.sendamount = page.locator('//a[text()="Transfer Funds"]');
       this.Amount = page.locator('//input[@type="text"]');
       this.transfer  = page.locator('//input[@class="button"]');

       //check the Accounts Overview
       this.overview = page.locator('//a[text()="Accounts Overview"]');
       this.Account = page.locator('[href="activity.htm?id=13566"]');
       //assertions
      // this.accnumbertext =page.locator('//td[text()="Account Number:"]');

       //check account activity
       this.month =page.locator('(//select[@class="input"])[1]');
       this.acctype = page.locator('(//select[@class="input"])[2]');
       this.goacctype = page.locator('//input[@class="button"]');
    
    }
      async Login(username,password){
        await this.usernameInput.waitFor({ state: 'visible', timeout: 5000 });
        await this.usernameInput.fill(username);
        await this.passwordInput.waitFor({ state: 'visible', timeout: 5000 });
        await this.passwordInput.fill(password);
        await this.loginbutton.waitFor({ state: 'visible', timeout: 5000 });
        await this.loginbutton.click();

      }
      //   async opennewACC(){
      //   await this.newAccount.click();
      //   await this.page.waitForTimeout(5000);
      //   await this.acoountType.selectOption('SAVINGS');
      //   await this.page.waitForTimeout(5000);
      //   await this.openAcc.click();
      //   await this.page.waitForTimeout(2000);

      // }

          async opennewACC() {
          console.log('Opening new account...');
          await this.newAccount.waitFor({ state: 'visible', timeout: 5000 });
          await this.newAccount.click();

          // Wait for account type dropdown to appear
          await this.acoountType.waitFor({ state: 'visible', timeout: 5000 });
          await this.acoountType.selectOption('1'); // Use actual value or index

          await this.openAcc.first().waitFor({ state: 'visible', timeout: 5000 });
          await this.openAcc.first().click();

          // Optional: wait for navigation or confirmation message
          await this.page.waitForLoadState('networkidle');
}

        async TransferFunds(){
        await this.sendamount.waitFor({ state: 'visible', timeout: 5000 });
        await this.sendamount.click();
        await this.Amount.waitFor({ state: 'visible', timeout: 5000 });
        await this.Amount.fill('500');
        
        await this.transfer.click();
      }
        async AccountOverview(){
        await this.overview.waitFor({ state: 'visible', timeout: 6000 });
        await this.overview.click();
        await this.Account.waitFor({ state: 'visible', timeout: 6000 });
        await this.Account.click();
        //assertions
        // await expect (this.accnumbertext).toHaveText('Account Number:');
        // await this.page.waitForTimeout(2000);
      }
      // async AccountActivity(){
      // await this.month.selectOption('July');
      // await this.page.waitForTimeout(2000);
      // await this.acctype.selectOption('Credit');
      // await this.page.waitForTimeout(2000);
      // await this.goacctype.click();
      // await this.page.waitForTimeout(2000);
      // }

      async AccountActivity() {
      await this.month.waitFor({ state: 'visible',timeout: 5000 });
      await this.month.selectOption('July');
      await this.acctype.waitFor({ state: 'visible',timeout: 5000 });
      await this.acctype.selectOption('Credit');
      await this.goacctype.waitFor({ state: 'attached',timeout: 5000 });
      await this.goacctype.click();
      await this.page.close();




}


}