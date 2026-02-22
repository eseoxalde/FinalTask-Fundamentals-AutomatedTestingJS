class LoginPage {
  get inputUsername() {
    return $('//input[@id="user-name"]');
  }

  get inputPassword() {
    return $('//input[@id="password"]');
  }

  get btnSubmit() {
    return $('//input[@id="login-button"]');
  }

  get errorMessage() {
    return $('//h3[@data-test="error"]');
  }

  async login(username, password) {
    await this.inputUsername.setValue(username);
    await this.inputPassword.setValue(password);
    await this.btnSubmit.click();
  }

  async open() {
    await browser.url("/");
  }

  async clearField(element) {
    await element.click();
    await browser.keys(["Control", "a"]);
    await browser.keys("Backspace");
  }

  async getErrorMessage() {
    return await this.errorMessage.getText();
  }
}

module.exports = new LoginPage();
