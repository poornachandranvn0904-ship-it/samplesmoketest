import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { CompanySelectionPage } from '../pages/companySelection.page';
import { OpportunityPage } from '../pages/opportunityPage';
import { QuotePage } from '../pages/quote.Page';
import { ToDosPage } from '../pages/ToDosPage';

let loginPage: LoginPage;
let companySelectionPage: CompanySelectionPage;
let opportunityPage: OpportunityPage;
let quotePage: QuotePage;
let todoPage: ToDosPage;

test.beforeEach(async ({ page }) => {

  loginPage = new LoginPage(page);
  companySelectionPage = new CompanySelectionPage(page);
  opportunityPage = new OpportunityPage(page);
  quotePage = new QuotePage(page);
  todoPage = new ToDosPage(page);

  await test.step('Login and Account Selection', async () => {
    await loginPage.goto();
    await loginPage.login();
    await loginPage.clickOK();

    await expect(page).toHaveURL(/.*accounts/);

    await companySelectionPage.selectAccount();
  });

});

test('Create Opportunity Flow', async ({ page }) => {

  await test.step('Navigate to Opportunity Creation', async () => {
    await opportunityPage.goToOpportunities();
    await opportunityPage.clickNewOpportunity();
  });

  await test.step('Fill Opportunity Details', async () => {

    const opportunityData = {
      name: `Automation Opp - ${Date.now()}`,
      template: 'Formal',
      buildingType: 'Commercial',
      sector: 'Corporate/Office',
      projectType: 'Service'
    };

    await opportunityPage.fillOpportunityDetails(opportunityData);
  });

  await test.step('Fill Account Details', async () => {

    await opportunityPage.fillAccountDetails(
      'Automation Account',
      'test@gmail.com',
      '9999999999',
      '500 Main St'
    );

  });

  await test.step('Submit Opportunity', async () => {
    await opportunityPage.submit();
  });

});


test('Create ToDo and Note', async () => {

  await test.step('Create ToDo', async () => {

    await todoPage.createTodo(
      'Automation New To Do Opportunities',
      'Poornachandran QA'
    );

  });

  await test.step('Create Note', async () => {

    await todoPage.createNote(
      'Automation Note Content'
    );

  });

});


test('Quote Flow', async () => {

  await test.step('Open Quote Design', async () => {
    await quotePage.openQuoteDesign();
  });

  await test.step('Add Items', async () => {
    await quotePage.addItemToQuote('Alula RE012-17');
    await quotePage.addItemToQuote('Alarm Controls CP1-1760');
  });

  await test.step('Location Operations', async () => {
    await quotePage.deleteLocation();
    await quotePage.createLocation('classroom');
    await quotePage.addItemToQuote('Alarm Controls CP1-1760');
  });

  await test.step('Quote Operations', async () => {
    await quotePage.duplicateQuote();
    await quotePage.exportCSV();
    await quotePage.downloadInstallerReport();
  });

});