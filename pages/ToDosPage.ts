import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ToDosPage extends BasePage {
  // 1. Define the types for your locators
  readonly newTodoBtn: Locator;
  readonly nameTextbox: Locator;
  readonly resourceIcon: Locator;
  readonly assignBtn: Locator;
  readonly newNoteBtn: Locator;
  readonly noteEditor: Locator;
  readonly createBtn: Locator;

  constructor(page: Page) {
    super(page);
    // 2. Initialize the locators inside the constructor
    this.newTodoBtn = this.page.getByText('New To Do');
    this.nameTextbox = this.page.getByRole('textbox', { name: 'Name' });
    this.resourceIcon = this.page.locator('.resource-padding .resources-wrapper .mat-icon svg');
    this.assignBtn = this.page.getByRole('button', { name: 'Assign' });
    this.newNoteBtn = this.page.getByText('New Note');
    this.noteEditor = this.page.locator('.ql-editor');
    this.createBtn = this.page.getByRole('button', { name: 'Create' });
  } // <--- Added missing closing brace for constructor

  async createTodo(todoName: string, user: string) {
    // Click New To Do
    await expect(this.newTodoBtn).toBeVisible({ timeout: 20000 });
    await this.newTodoBtn.click();

    // Fill Name
    await expect(this.nameTextbox).toBeVisible();
    await this.nameTextbox.fill(todoName);

    // Click Resource Icon
    await expect(this.resourceIcon).toBeVisible({ timeout: 20000 });
    await this.resourceIcon.click();

    // Select User from overlay
    await this.page
      .locator(`[id^="cdk-overlay"] .resource-font:has-text("${user}")`)
      .click();

    // Click Assign
    await expect(this.assignBtn).toBeVisible();
    await this.assignBtn.click();
  }

  async createNote(noteText: string) {
    await expect(this.newNoteBtn).toBeVisible({ timeout: 20000 });
    await this.newNoteBtn.click();

    await expect(this.noteEditor).toBeVisible();
    await this.noteEditor.fill(noteText);

    await expect(this.createBtn).toBeVisible();
    await this.createBtn.click();
  }
}