export class Formfill{

    constructor(page){
     
        this.page =page;

        this.firstname =page.locator('#firstName');
        this.lastname =page.locator('#lastName');
        this.gender  = page.locator('(//label[@class="custom-control-label"])[1]');
        this.email =page.locator('#userEmail');
        this.number =page.locator('#userNumber');
        this.subject =page.locator('(//div[@class="css-1g6gooi"])[1]');
        this.hobbies  = page.locator('(//label[@class="custom-control-label"])[4]');
        this.selectfile = page.locator('#uploadPicture');
        this.subject =page.locator('#currentAddress');

        this.statedropdown = page.locator('#state');
        this.citydropdown = page.locator('#city');

    }
    async userpage(){
        await this.page.goto('https://demoqa.com/automation-practice-form');
                await this.page.waitForTimeout(2000);

    }

    async userdetailes(form){
        await this.firstname.fill(form.firstName);
        await this.lastname.fill(form.lastName);
        await this.gender.click();
        await this.email.fill(form.eamilId);
        await this.number.fill(form.Mobile);
        await this.subject.fill(form.subject);
        await this.hobbies.click();
        await this.selectfile.setInputFiles('fixtures/Infection_Control_Checklist_Physiotherapy.pdf')
        await this.subject.fill(form.Address);
    }

    async stateandcity(stateName, cityName){
        await this.statedropdown.click();
        await this.page.getByText(stateName, { exact: true }).click();   
        await this.citydropdown.click();
        await this.page.getByText(cityName, { exact: true }).click();

    }
}