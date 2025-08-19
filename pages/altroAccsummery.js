export class AccountSummary {

    constructor(page) {
        this.page = page;
        this.myacctab = page.locator('#LinkHeader1');
        this.personal = page.locator('#LinkHeader2');
        this.business = page.locator('#LinkHeader3');
        this.insideAltro = page.locator('#LinkHeader4');

        this.accSummary = page.locator('#MenuHyperLink1');
        this.recentTransaction = page.locator('#MenuHyperLink2');
        this.transferFunds = page.locator('#MenuHyperLink3');
        this.newsArticles = page.locator('#MenuHyperLink4');

        this.dropdown = page.locator('#listAccounts');
        this.goDrop = page.locator('#btnGetAccount');
        this.accHistory = page.locator('//h1[text()="Account History - 800001 Checking"]');
    }

    async openurl(){
        await this.page.goto('https://demo.testfire.net/bank/main.jsp');
    }
    async MYACCOUNT() {
        await this.myacctab.waitFor({ state: 'visible' });
    }

    async PERSONAL() {
        await this.personal.waitFor({ state: 'visible' });
    }

    async SMALLBUSINESS() {
        await this.business.waitFor({ state: 'visible' });
    }

    async INSIDEALTRO() {
        await this.insideAltro.waitFor({ state: 'visible' });
    }

    async VIEWACC() {
        await this.accSummary.waitFor({ state: 'visible' });
    }

    async VIEWRECENTTRANSACTION() {
        await this.recentTransaction.waitFor({ state: 'visible' });
    }

    async TRANSFERFUNDS() {  
        await this.transferFunds.waitFor({ state: 'visible' });
    }

    async SEARCHNEWS() {
        await this.newsArticles.waitFor({ state: 'visible' });
    }

    async SELECTDROP() {  
        await this.dropdown.selectOption({ label: '800001 Checking' });
    }

    async SELECTGO() {
        await this.goDrop.click();
    }
    async ACCHISTORY() {
    await this.accHistory.waitFor({ state: 'visible' });
}
}