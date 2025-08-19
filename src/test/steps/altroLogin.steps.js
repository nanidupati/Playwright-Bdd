import { Given,When,Then,setDefaultTimeout } from "@cucumber/cucumber";
import {Login} from "../../../pages/Altrologin.js"
import { ExcelUtil } from '../../../utils/excelaltro.js';
import { chromium } from 'playwright';
setDefaultTimeout(20 * 1000);
let browser;
let page;
let login;

         Given('I navigate to the login page',{ timeout: 20000 }, async ()=> {
         browser = await chromium.launch({ headless: false });
         const context = await browser.newContext();
         page = await context.newPage();
         login = new Login(page);
         await login.openaltro();
         });

        When('I login using row {int} from Excel', async (rowNum) => {
  const data = ExcelUtil.getData(rowNum); // ✅ correct usage
  await login.userlogin(data);
});


  
         Then('I should see login result based on type', async () => {
            await login.textverify();
            await browser.close();
         
         });


