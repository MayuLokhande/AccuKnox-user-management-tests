import {test, expect} from '@playwright/test';
import { LoginPage } from '../pageobject/login';
import {AdminPage} from '../pageobject/admin';
import {searchUser}from '../pageobject/search';
import {EditUser} from '../pageobject/edit';
import {DeleteUser} from '../pageobject/delete';

test('Login to website', async ({page})=>{

const login = new LoginPage(page);
const admin = new AdminPage(page);
const search = new searchUser(page);
const edit = new EditUser(page);
const deleting = new DeleteUser(page);
 
  await login.goto();
  await login.logindetail('Admin', 'admin123');

  await admin.gotoadmin();
  await admin.addnewuser('James Butler','test@123','James@123','James@123');

  await search.Search('test@123', 'James Butler');

  await edit.edituser();

  await deleting.deleteuser();

});