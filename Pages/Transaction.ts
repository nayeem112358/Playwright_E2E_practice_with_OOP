import { Page } from "@playwright/test";

export class Transaction {
  constructor(private page: Page) {}
  async transactionList(){
    await this.page.getByRole('link', { name: 'Transaction List' }).click();
  }
}