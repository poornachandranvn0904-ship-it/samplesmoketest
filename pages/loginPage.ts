import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

  readonly emailTextbox: Locator;
  readonly passwordTextbox: Locator;
  readonly nextButton: Locator;
  readonly okButton: Locator;

  constructor(page: Page) {
    super(page);
    this.emailTextbox = this.page.getByRole('textbox', { name: 'Email Address' });
    this.passwordTextbox = this.page.getByRole('textbox', { name: 'Password' });
    this.nextButton = this.page.locator('#next');
    this.okButton = this.page.getByRole('button', { name: 'OK' });
  }

  async goto() {
    await this.page.goto(process.env.BASE_URL1!);
  }

  async login() {
    await this.emailTextbox.fill(process.env.EMAIL!);
    await this.passwordTextbox.fill(process.env.PASSWORD!);
    await this.nextButton.click();
  }

  async clickOK() {
    await this.okButton.waitFor({ state: 'visible', timeout: 90000 });
    await this.okButton.click();
  }

}