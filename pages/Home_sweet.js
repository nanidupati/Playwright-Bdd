export class SweetHome {
  constructor(page) {
    this.page = page;

    // Sweet Selection & Cart
    this.browse = page.locator('[class="btn btn-primary btn-lg sweets"]');
    this.addcart = page.locator('[data-name="Sherbet Discs"]');
    this.basket = page.locator('//a[text()=" Basket"]');

    // Billing Form Locators
    this.fullname = page.locator('#name').first();     // Resolved multiple match
    this.email = page.locator('#email');
    this.address = page.locator('#address');
    this.address2 = page.locator('#address2');
    this.selectCountry = page.locator('#country');
    this.selectCity = page.locator('#city');
    this.zipcode = page.locator('#zip');

    // Card Payment Locators
    this.cardname = page.locator('#cc-name');
    this.cardnumber = page.locator('#cc-number');
    this.expriedate = page.locator('#cc-expiration');
    this.cvvnumber = page.locator('#cc-cvv');

    this.checkout = page.locator('//button[text()="Continue to checkout"]');
  }

  async openurl() {
    await this.page.goto('https://sweetshop.vivrichards.co.uk/');
  }

  async byesweets() {
    await this.browse.click();
    await this.addcart.click();
    await this.basket.click();
  }

async userdetailes(billing) {
  await this.fullname.fill(billing.fullName);
  await this.email.fill(billing.email);
  await this.address.fill(billing.addressLine1);
  await this.address2.fill(billing.addressLine2);

  await this.selectCountry.selectOption({ label: billing.county });
  await this.page.waitForTimeout(3000); // wait for city dropdown to populate

  // 🔎 Debug available cities
  const cityOptions = await this.selectCity.locator('option').allTextContents();
  console.log("Available cities:", cityOptions);

  // Temporarily disable to avoid timeout
  // await this.selectCity.selectOption({ label: billing.city });

  await this.zipcode.fill(billing.postcode);
}



  async carddetailes(payment) {
    await this.cardname.fill(payment.cardholderName);
    await this.cardnumber.fill(payment.cardNumber);
    await this.expriedate.fill(payment.expiryYear);
    await this.cvvnumber.fill(payment.cvv);
    await this.checkout.click();
  }
}
