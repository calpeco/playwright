const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

Given('I am on the login page', async function() {
  await this.loginPage.open();
});

When('I login with username {string} and password {string}', 
  async function(username, password) {
    await this.loginPage.login(username, password);
});

Then('I should see the error message {string}', 
  async function(expectedMessage) {
    const actualMessage = await this.loginPage.getErrorMessage();
    expect(actualMessage).toContain(expectedMessage);
});

Then('I should be redirected to the home page', async function() {
  const currentURL = this.page.url();
  expect(currentURL).toContain('/home');
});

Given('I am logged in as {string}', async function(username) {
  await this.loginPage.open();
  await this.loginPage.login(username, 'password123');
  await expect(this.page).toHaveURL(/.*home/);
});

When('I search for {string}', async function(searchTerm) {
  await this.homePage.search(searchTerm);
});

Then('I should see search results containing {string}', 
  async function(expectedText) {
    const results = await this.homePage.getSearchResults();
    expect(results).toContain(expectedText);
});