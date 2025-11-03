import {Page} from '@playwright/test';

export class searchUser{
    readonly page: Page;

    constructor (page: Page){
        this.page = page;
    }
    async Search(username: string, employeename:string){
        await this.page.fill("(//input[@class='oxd-input oxd-input--active'])[2]",username);
        await this.page.locator('(//div[@class="oxd-select-text-input"])[1]').click();
        await this.page.getByRole('option', { name: 'Admin' }).click();
        await this.page.fill('//input[@placeholder="Type for hints..."]',employeename);
        await this.page.locator('(//div[@class="oxd-select-text-input"])[2]').click();
        await this.page.getByRole('option',{name: 'Enabled'}).click();

        await this.page.click('//button[@type="submit"]');
        
    }
}