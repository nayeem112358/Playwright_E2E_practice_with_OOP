import { test, expect, Page } from '@playwright/test';
import { User } from '../Pages/User';
import { faker } from '@faker-js/faker';
import { generateRandomNumber } from '../utils/utils';
import { Transaction } from '../Pages/Transaction';
import { UserModel } from '../Models/User.model.ts';
let page: Page;

test.beforeAll(async ({ browser }) => {
  page = await browser.newPage();
});

test.afterAll(async () => {
  await page.close();
});

test("Check if admin can login and see dashboard", async () => {
    const login=new User(page);
    await login.userLogin("admin@dmoney.com", "1234");
    await expect(page.getByRole('banner')).toContainText('Admin Dashboard');
});

test("Check if admin is not allowed to update admin user profile",async()=>{
    const userProfile=new User(page);
    await userProfile.updateProfile();
    const txtActual=await page.getByText('Stupid! Do not try to update').textContent();
    expect(txtActual).toContain("Stupid! Do not try to update this!")
    await page.getByRole('button', { name: 'Close' }).click();
    await page.getByRole('button', { name: 'Cancel' }).click();
    
})

test("Check if admin can create new user",async()=>{
    const userData: UserModel = {
        name: faker.person.fullName(),
        email: `nayeem${generateRandomNumber(1000, 9999)}@gmail.com`,
        password: "1234",
        phoneNumber: `0171${generateRandomNumber(1000000, 9999999)}`,
        nid: "123456789"
    }
    const user=new User(page);
    await user.createUser(userData);
    const txtActual=await page.getByText("User created").textContent()
    expect(txtActual).toContain("User created")
})

test("Check if admin can search a user from the user list with user id",async()=>{
    const id=103172;
    const search=new User(page);
    await search.userSearch(id);
    await page.waitForTimeout(4000)
    await expect(page.locator(".MuiTable-root .MuiTableBody-root .MuiTableRow-root")).toHaveCount(1);
});

test("Check if admin can update the information of a user",async()=>{
    const update=new User(page);
    await update.userUpdate();
    const txtActual=await page.getByText('User updated successfully').textContent();
    expect(txtActual).toContain("User updated successfully")
    await page.getByRole('button', { name: 'Close' }).click();
})

test("Check if admin can go back to the user list page from the user details page",async()=>{
    const userList=new User(page);
    await userList.userListNavigation();
    await expect(page).toHaveURL("https://dmoneyportal.roadtocareer.net/admin/users");
})

test("Check if admin can change password",async()=>{
    const password=new User(page);
    await password.changePassword();
    const txtActual=await page.getByText('Stupid! Do not try to update').textContent()
    expect(txtActual).toContain("Stupid! Do not try to update this!")
    await page.getByRole('button', { name: 'Cancel' }).click();    
})

test("Check if admin can see the transaction table data",async()=>{
    const transaction=new Transaction(page);
    await transaction.transactionList();
    const rows=await page.locator(".MuiBox-root .MuiPaper-root")
    await expect(rows).not.toHaveCount(0);
})

test("Check if admin can logout",async()=>{
    const adminlogout=new User(page);
    await adminlogout.logout();
    await expect(page).toHaveURL('https://dmoneyportal.roadtocareer.net/login');
    await page.pause();
})

