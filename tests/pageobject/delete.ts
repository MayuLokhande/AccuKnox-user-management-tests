import {Page} from '@playwright/test';

export class DeleteUser{
    readonly page : Page;

    constructor (page : Page){
        this.page = page;
    }
    async deleteuser(){
        await this.page.click('//i[@class="oxd-icon bi-trash"]');
    }
}