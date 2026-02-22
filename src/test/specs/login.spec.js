const LoginPage = require("../pageobjects/login.page");
const InventoryPage = require("../pageobjects/inventory.page");
const data = require("../data/login.data");
const allure = require("@wdio/allure-reporter").default;

describe("SauceDemo Login Tests", () => {
  /**
   * 1. visit www.saucedemo.com
   */
  beforeEach(async () => {
    await browser.url("/");
  });

  /**
   * ## UC-1 Test Login form with empty credentials:
   * Type any credentials into "Username" and "Password" fields.
   * Clear the inputs.
   * Hit the "Login" button.
   * Check the error messages: "Username is required".
   */
  it("should throw error 'Username is required'", async () => {
    allure.addFeature("Login");
    allure.addDescription(
      "Validate error when username and password are empty",
    );

    await LoginPage.login("test", "test");
    await LoginPage.clearField(LoginPage.inputUsername);
    await LoginPage.clearField(LoginPage.inputPassword);
    await LoginPage.btnSubmit.click();
    await expect(LoginPage.errorMessage).toHaveText(
      "Epic sadface: Username is required",
    );
  });

  /**
   * ## UC-2 Test Login form with credentials by passing Username:

   * Type any credentials in username.
   * Enter password.
   * Clear the "Password" input.
   * Hit the "Login" button.
   * Check the error messages: "Password is required".
   */
  it("should throw error 'Password is required'", async () => {
    allure.addFeature("Login");
    allure.addDescription("Validate error when password is empty");

    await LoginPage.login("test", "test");
    await LoginPage.clearField(LoginPage.inputPassword);
    await LoginPage.btnSubmit.click();
    await expect(LoginPage.errorMessage).toHaveText(
      "Epic sadface: Password is required",
    );
  });

  /**
   * ## UC-3 Test Login form with credentials by passing Username & Password:

   * Type credentials in username which are under Accepted username are sections.
   * Enter password as secret sauce.
   * Click on Login and validate the title “Swag Labs” in the dashboard.
    */
  data.validUsers.forEach((user) => {
    it(`should login successfully with username: ${user}`, async () => {
      allure.addFeature("Login");
      allure.addDescription("Validate successful login with valid users");

      await LoginPage.login(user, data.validPassword);
      await expect(InventoryPage.title).toHaveText("Swag Labs");
    });
  });
});
