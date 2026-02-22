# Saucedemo Automation Framework

# Task description

Automation framework developed for testing the login functionality of Saucedemo.
Launch URL: https://www.saucedemo.com/

## UC-1 Test Login form with empty credentials:

- Type any credentials into "Username" and "Password" fields.
- Clear the inputs.
- Hit the "Login" button.
- Check the error messages: "Username is required".

## UC-2 Test Login form with credentials by passing Username:

- Type any credentials in username.
- Enter password.
- Clear the "Password" input.
- Hit the "Login" button.
- Check the error messages: "Password is required".

## UC-3 Test Login form with credentials by passing Username & Password:

- Type credentials in username which are under Accepted username are sections.
- Enter password as secret sauce.
- Click on Login and validate the title “Swag Labs” in the dashboard.

Provide parallel execution, add logging for tests and use Data Provider to parametrize tests. Make sure that all tasks are supported by these 3 conditions: UC-1; UC-2; UC-3.

## To perform the task use the various of additional options:

- Test Automation tool: WebDriverIO;
- Browsers: 1. Firefox; 2. Chrome;
- Locators: XPath;
- Patterns: Page Object;
- Assertions: Use from the selected framework;
- [Optional] Loggers: Use from the selected framework.

# Tech Stack

- Test Automation Tool: WebDriverIO v9
- Framework: Mocha
- Assertion Library: expect-webdriverio
- Browsers: Chrome & Firefox
- Reporting: Allure Reporter
- Pattern: Page Object Model
- Locators Strategy: XPath

# Data Provider

Valid users are defined in src/test/data/login.data.js

# Parallel Execution

Configured in wdio.conf.js

- maxInstances: 5
- Chrome
- MicrosoftEdge – Firefox couldn’t be made to work on Linux

# Instalation

npm install

# Run test

npm test

# Generate Allure Report

npm run test:report

# Report Output

allure-report/index.html

# Screenshots on Failure

Failed tests automatically generate screenshots using the afterTest hook.
Screenshots are stored in ./artifacts/screenchots/
This ensure visual evidence is generated for every failed text execution.
