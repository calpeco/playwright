// pages/google-search-page.js
class SearchPage {
  constructor(page) {
    this.page = page;
    this.searchBox = page.locator('textarea[name="q"]');
    this.searchButton = page.locator('input[value="Google Search"]');
    this.firstResult = page.locator('#search a').first();
  }

  async goto() {
    await this.page.goto('https://www.google.com');
  }

  async search(text) {
    await this.searchBox.fill(text);
    await this.searchButton.click();
  }

  async getFirstResultText() {
    return await this.firstResult.textContent();
  }
}

module.exports = { GoogleSearchPage };