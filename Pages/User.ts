import { Page } from "@playwright/test";
import { UserModel } from "../Models/User.model";

export class User {
  constructor(private page: Page) {}
  async userLogin(email: string, password: string) {
    await this.page.goto("https://dmoneyportal.roadtocareer.net/login");
    await this.page
      .getByRole("textbox", { name: "Email or Phone Number" })
      .fill("admin@dmoney.com");
    await this.page.getByRole("textbox", { name: "Password" }).fill("1234");
    await this.page.getByRole("button", { name: "LOGIN" }).click();
  }

  async createUser(
    userData: UserModel
  ) {
    await this.page.getByRole("link", { name: "Create User" }).click();
    await this.page.getByRole("textbox", { name: "Name" }).fill(userData.name);
    await this.page.getByRole("textbox", { name: "Email" }).fill(userData.email);
    await this.page.getByRole("textbox", { name: "Password" }).fill(userData.password);
    await this.page
      .getByRole("textbox", { name: "Phone Number" })
      .fill(userData.phoneNumber);
    await this.page.getByRole("textbox", { name: "NID" }).fill(userData.nid);
    await this.page.locator("#mui-component-select-role").click();
    await this.page.getByRole("option", { name: "Customer" }).click();
    await this.page.getByRole("button", { name: "CREATE USER" }).click();
  }

  async userSearch(id: number) {
    await this.page.getByRole("link", { name: "User List" }).click();
    await this.page.getByRole("combobox").first().click();
    await this.page.getByRole("option", { name: "Search by ID" }).click();
    await this.page.getByRole("textbox", { name: "Enter User ID" }).click();
    await this.page
      .getByRole("textbox", { name: "Enter User ID" })
      .fill("103172");
  }

  async userUpdate() {
    await this.page.getByRole("button", { name: "VIEW" }).click();
    await this.page.getByRole("button", { name: "Edit" }).click();
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  async userListNavigation() {
    await this.page.getByRole("button", { name: "Back to User List" }).click();
  }

  async updateProfile() {
    await this.page.getByRole("button", { name: "Edit" }).click();
    await this.page.getByRole("button", { name: "Save" }).click();
  }

  async changePassword() {
    await this.page.locator(".MuiButtonBase-root").nth(1).click();
    await this.page.getByRole("menuitem", { name: "Change Password" }).click();
    await this.page
      .getByRole("textbox", { name: "New Password", exact: true })
      .fill("1234");
    await this.page
      .getByRole("textbox", { name: "Confirm New Password" })
      .fill("1234");
    await this.page.getByRole("button", { name: "Change Password" }).click();
  }

  async logout() {
        await this.page.locator(".MuiButtonBase-root").nth(1).click();
        await this.page.getByRole('menuitem', { name: 'Logout' }).click();
  }
}
