import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CompanySelectionPage extends BasePage {

  readonly account: Locator;

  constructor(page: Page) {
    super(page);
    this.account = this.page.getByText(process.env.COMPANY!);
  }

  async selectAccount() {
    await expect(this.account).toBeVisible();
    await this.account.click();
  }

}