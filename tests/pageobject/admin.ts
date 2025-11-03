import {Page} from '@playwright/test';

export class AdminPage {
    readonly page : Page;

    constructor (page : Page){
        this.page = page;
    }

    async gotoadmin(){
        await this.page.getByRole('link', { name: 'Admin' }).click();
        await this.page.getByRole('button', { name: 'Add' }).click();
       
    }

    async addnewuser(employeename:string,username: string, password: string, Confirmedpassword: string){
    await this.page.locator('(//div[@class="oxd-select-text-input"])[1]').click();
    await this.page.getByRole('option', { name: 'Admin' }).click();
    await this.page.fill('//input[@placeholder="Type for hints..."]',employeename);
    await this.page.locator('(//div[@class="oxd-select-text-input"])[2]').click();
    await this.page.getByRole('option',{name: 'Enabled'}).click();
    await this.page.fill("(//input[@class='oxd-input oxd-input--active'])[2]",username);
    await this.page.fill('(//input[@type="password"])[1]',password);
    await this.page.fill('(//input[@type="password"])[2]',Confirmedpassword);
    await this.page.click('//button[@type="submit"]');
}
}