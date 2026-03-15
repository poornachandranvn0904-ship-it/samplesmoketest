import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class QuotePage extends BasePage {

  readonly quoteTab: Locator;
  readonly designTab: Locator;
  readonly locationDropdown: Locator;
  readonly searchBox: Locator;
  readonly addToQuoteBtn: Locator;
  readonly moreIcon: Locator;

  constructor(page: Page) {
    super(page);

    this.quoteTab = page.getByText('Quote', { exact: true });
    this.designTab = page.getByText('Design', { exact: true });
    this.locationDropdown = page.locator('.mat-icon.notranslate.icon-12.chevron-down > svg').first();

    this.searchBox = page.getByRole('textbox', { name: 'Type here to add or create a' });
    this.addToQuoteBtn = page.getByRole('button', { name: 'Add to quote' });

    this.moreIcon = page.locator('#quoteMoreIcon');
  }

  async openQuoteDesign() {

    await expect(this.quoteTab).toBeVisible({ timeout: 10000 });
    await this.quoteTab.click();

    await expect(this.designTab).toBeVisible({ timeout: 15000 });
    await this.designTab.click();

    await expect(this.page.getByText('Locations')).toBeVisible();

    await expect(this.locationDropdown).toBeVisible();
    await this.locationDropdown.click();
  }

  async addItemToQuote(itemName: string) {

    await expect(this.searchBox).toBeVisible();

    await this.searchBox.fill(itemName);

    const searchResult = this.page.getByText(itemName).first();

    await expect(searchResult).toBeVisible({ timeout: 10000 });

    await searchResult.click();

    await expect(this.addToQuoteBtn).toBeEnabled();

    await this.addToQuoteBtn.click();
  }

  async deleteLocation() {

    await expect(this.page.getByText('Outdoor')).toBeVisible();

    await this.page.locator('[id="34140"] .mat-icon').click();

    await this.page.getByRole('menuitem', { name: 'Delete' }).click();

    await this.page.getByRole('button', { name: 'Yes, delete' }).click();
  }

  async createLocation(locationName: string) {

    await this.page.getByText('+ New location').click();

    await this.page.getByRole('combobox', { name: 'Location Name *' }).fill(locationName);

    await this.page.getByRole('button', { name: 'Create', exact: true }).click();
  }

  async duplicateQuote() {

    await this.moreIcon.click();

    await this.page.getByRole('menuitem', { name: 'Duplicate' }).click();

    await this.page.getByRole('button', { name: 'Duplicate' }).click();
  }

  async exportCSV() {

    await this.moreIcon.click();

    const downloadPromise = this.page.waitForEvent('download');

    await this.page.getByRole('menuitem', { name: 'Export items to CSV' }).click();

    const download = await downloadPromise;

    console.log(download.suggestedFilename());
  }

  async downloadInstallerReport() {

    await this.moreIcon.click();

    await this.page.getByRole('menuitem',
      { name: 'Download installer report' }).click();

    const reportPromise = this.page.waitForEvent('download');

    await this.page.getByRole('button', { name: 'Download' }).click();

    const report = await reportPromise;

    console.log(report.suggestedFilename());
  }

}