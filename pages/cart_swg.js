import { expect } from "@playwright/test";

export class CartPage{

    constructor(page){
        this.page=page;
        this.addcart= page.locator('.shopping_cart_link');
        this.priceverify =page.locator('.inventory_item_price');
        this.checkout = page.locator('#checkout');
        this.verifycheckout = page.locator('.title');

        this.usernm = page.locator('#first-name');
        this.userlnm = page.locator('#last-name');
        this.zip = page.locator('#postal-code');
        this.continue = page.locator('#continue');
        this.finis = page.locator('#finish');
        this.orderconfirmation = page.locator('.complete-header')
        this.backtoHomePage = page.locator('#back-to-products');
    }


        async OpenCart(){
            await this.addcart.click();
        }
        async VerifyPrice(){
        await expect(this.priceverify).toHaveText('$29.99');
        }
        async Order(){
            await this.checkout.click();
            await expect(this.verifycheckout).toHaveText('Checkout: Your Information');
        }

        async AddAddress(usernme,lastname,zipcode){
            await this.usernm.fill(usernme);
            await this.userlnm.fill(lastname);
            await this.zip.fill(zipcode);

            await this.continue.click();
            await this.finis.click();

            await expect(this.orderconfirmation).toHaveText('Thank you for your order!');

            await this.backtoHomePage.click();

        }
}