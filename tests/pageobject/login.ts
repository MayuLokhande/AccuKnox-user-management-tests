import {Page} from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    
constructor(page: Page) {
    this.page = page;
  }
async goto() {
    await this.page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  }

async logindetail(username: string, password: string){
     await this.page.waitForSelector("//input[@placeholder='Username']", { timeout: 30000 });
    await this.page.fill("//input[@placeholder='Username']", username);
    await this.page.fill("//input[@placeholder='Password']", password);
    await this.page.click('//button[@type="submit"]');
}
}