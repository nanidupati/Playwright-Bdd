export class Hompage{


   constructor(page){
    this.page=page;

    this.sorting = page.locator('.product_sort_container');
    this.selectproduct = page.locator('//div[text()="Sauce Labs Backpack"]');
    this.addtocart = page.locator('#add-to-cart');
}


     async sortByNameAtoZ(){
 
        await this.sorting.selectOption('az')

      }

      async sortByPriceLowToHigh(){
        await this.sorting.selectOption('lohi');
    
      }
      async sortByPriceToHighLow(){
        await this.sorting.selectOption('hilo');
      }

      async selectBag(){
        await this.selectproduct.click();
        await this.addtocart.click();
      }
}