import {test} from "@playwright/test"
import { Login } from "../pages/login_swg"
import {Hompage} from "../pages/Homepage_swg"
import {CartPage} from "../pages/cart_swg"


test(' Swag Login validation', async ({page})=>{

    const swag = new Login(page);
    const home = new Hompage(page);
    const cart = new CartPage(page);


    await swag.openUrl();
    await swag.login('standard_user', 'secret_sauce');
    await swag.verifyText();

    await home.sortByNameAtoZ();
    await page.waitForTimeout(3000);
    await home.sortByPriceLowToHigh();
    await page.waitForTimeout(3000);
    await home.sortByPriceToHighLow();
    await page.waitForTimeout(3000);
    await home.selectBag();
    await page.waitForTimeout(3000);


    await cart.OpenCart();
    await page.waitForTimeout(3000);
    await cart.VerifyPrice()
    await page.waitForTimeout(3000);
    await cart.Order();
    await page.waitForTimeout(3000);
    await cart.AddAddress('Nani','Power','422212');
    await page.waitForTimeout(3000);






})