import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export interface OpportunityDetails {
  name: string;
  template: string;
  buildingType: string;
  sector: string;
  projectType: string;

}

export class OpportunityPage extends BasePage {
  // Locators defined as properties
  readonly newOpportunityButton: Locator;
  readonly oppNameInput: Locator;
  readonly quoteTemplateDropdown: Locator;
  readonly buildingTypeDropdown: Locator;
  readonly marketSectorDropdown: Locator;
  readonly projectTypeDropdown: Locator;
  readonly nextButton: Locator;
  readonly accountNameInput: Locator;
  readonly accountEmailInput: Locator;
  readonly accountPhoneInput: Locator;
  readonly siteAddressInput: Locator;
  readonly addressSuggestion: Locator;
  readonly createOppButton: Locator;
  readonly newTodoBtn: Locator;
  readonly nameTextbox: Locator;
  readonly resourceIcon: Locator;
  readonly assignBtn: Locator;
  readonly newNoteBtn: Locator;
  readonly noteEditor: Locator;
  readonly createBtn: Locator;

  constructor(page: Page) {
    super(page);
    // Navigation & Dashboard
    this.newOpportunityButton = this.page.getByRole('button', { name: 'New opportunity' });
    
    // Opportunity Form Fields
    this.oppNameInput = this.page.locator('input[name="name"]'); 
    this.quoteTemplateDropdown = this.page.locator('#quote-template-select');
    this.buildingTypeDropdown = this.page.locator('#building-type-select');
    this.marketSectorDropdown = this.page.locator('#market-sector-select');
    this.projectTypeDropdown = this.page.locator('#project-type-select');
    
    // Account Form Fields
    this.accountNameInput = this.page.locator('input[name="accountName"]');
    this.accountEmailInput = this.page.locator('input[name="email"]');
    this.accountPhoneInput = this.page.locator('input[name="phone"]');
    this.siteAddressInput = this.page.locator('input[name="address"]');
    this.addressSuggestion = this.page.locator('.address-suggestion-item').first();

    // Buttons
    this.nextButton = this.page.getByRole('button', { name: 'Next' });
    this.createOppButton = this.page.getByRole('button', { name: 'Create' });

    this.newTodoBtn = page.getByText('New To Do');
    this.nameTextbox = page.getByRole('textbox', { name: 'Name' });
    this.resourceIcon = page.locator('.resource-padding .resources-wrapper .mat-icon svg');
    this.assignBtn = page.getByRole('button', { name: 'Assign' });

    this.newNoteBtn = page.getByText('New Note');
    this.noteEditor = page.locator('.ql-editor');
    this.createBtn = page.getByRole('button', { name: 'Create' });
  }

  async goToOpportunities() {
    await expect(this.page.locator('#app-nav-dashboard')).toBeVisible();
    await this.page.locator('#app-nav-opportunities').click();
  }

  async clickNewOpportunity() {
    await this.newOpportunityButton.click();
  }

  private async selectFromDropdown(dropdown: Locator, optionText: string) {
    await dropdown.click();
    await this.page.getByRole('option', { name: optionText, exact: true }).click();
  }

  async fillOpportunityDetails(details: OpportunityDetails) {
    const { name, template, buildingType, sector, projectType } = details;

    await this.oppNameInput.fill(name);
    await this.selectFromDropdown(this.quoteTemplateDropdown, template);
    await this.selectFromDropdown(this.buildingTypeDropdown, buildingType);
    await this.selectFromDropdown(this.marketSectorDropdown, sector);

    // Specific logic for the Project Type role-based selection
    await this.projectTypeDropdown.click();
    await this.page.getByRole('option', { name: projectType, exact: true }).click();

    await this.nextButton.click();
  }

  async fillAccountDetails(accName: string, email: string, phone: string, address: string) {
    await this.accountNameInput.fill(accName);
    await this.accountEmailInput.fill(email);
    await this.accountPhoneInput.fill(phone);

    await this.siteAddressInput.fill(address);
    // Ensure the suggestion is visible before clicking to avoid flakiness
    await this.addressSuggestion.waitFor({ state: 'visible' });
    await this.addressSuggestion.click();

    await this.nextButton.click();
  }

  async submit() {
    await this.createOppButton.click();
  }


  async createNote(noteText: string) {

    await this.newNoteBtn.click();

    await this.noteEditor.fill(noteText);

    await this.createBtn.click();
  }
}