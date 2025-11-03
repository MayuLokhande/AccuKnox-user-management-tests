import {Page} from '@playwright/test';

export class EditUser{
    readonly page : Page;

    constructor (page : Page){
        this.page = page;
    }
    async edituser(){
        await this.page.click('//i[@class="oxd-icon bi-pencil-fill"]');
        await this.page.locator('(//div[@class="oxd-select-text-input"])[1]').click();
        await this.page.getByRole('option', { name: 'ESS' }).click();
        await this.page.locator('(//div[@class="oxd-select-text-input"])[2]').click();
        await this.page.getByRole('option',{name: 'Disabled'}).click();
        await this.page.click('//button[@type="submit"]');

    }
}