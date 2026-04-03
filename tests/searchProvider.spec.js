const { test } = require('@playwright/test');
const LoginPage = require('../page/loginPO').LoginPage;
const SearchPage = require('../page/searchProviderPO').SearchPage; // Use require for the SearchPage class
const data = require('../fixture/data.json');

test('Search Provider US', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const searchPage = new SearchPage(page);

  await loginPage.login();
  await searchPage.searchProviderUS(data.providerUS[0]);
});
