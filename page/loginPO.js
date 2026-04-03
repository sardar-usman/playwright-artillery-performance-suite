require('dotenv').config();

class LoginPage {
  constructor(page) {
    this.page = page;
  }

  getEmailSelector() {
    return '#amplify-id-\\:r1\\:';
  }

  getPasswordSelector() {
    return '#amplify-id-\\:r4\\:';
  }

  getLoginButtonSelector() {
    return '.amplify-button--primary';
  }

  // overlayCloseButtonSelector() {
  //   return ;
  // }

  //launch browser
  async login() {
    await this.page.goto('https://platform.docnexus.ai');
    await this.page.locator(this.getEmailSelector()).fill(process.env.USER_EMAIL);

    await this.page.locator(this.getPasswordSelector()).fill(process.env.USER_PASSWORD);

    await this.page.locator(this.getLoginButtonSelector()).click();

    await this.page.waitForTimeout(5000);
    await this.page.locator('[data-test-id="button-close"]').click();
  }
}
module.exports = LoginPage;
