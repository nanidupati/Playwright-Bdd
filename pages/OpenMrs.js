import { timeStamp } from "console";

export class Patient{

    constructor(page){
        this.page  =page;

        this.usernameField = page.locator('//input[@name="username"]');
        this.usernameField = page.locator('//input[@name="password"]');
        this.locationDrop = page.locator('.select');
        this.submit=page.locator('//input[@type="submit"]');
        this. verifytext = page.locator('//h4')


        //patient reords  //#patient-search-results-table tbody tr:has-text("10010W")'
        this.findpaitentRecord =page.locator('#coreapps-activeVisitsHomepageLink-coreapps-activeVisitsHomepageLink-extension');
        this.searchpaitent = page.locator('.form-control');


        
        this.searchpaitent = page.locator('.form-control');
        this.searchpaitent = page.locator('.form-control');





        this.searchpaitent = page.locator('.form-control');
        this.searchpaitent = page.locator('.form-control');
        this.searchpaitent = page.locator('.form-control');
        this.searchpaitent = page.locator('.form-control');
        this.searchpaitent = page.locator('.form-control');
        this.searchpaitent = page.locator('.form-control');
        this.searchpaitent = page.locator('.form-control');

    }

}