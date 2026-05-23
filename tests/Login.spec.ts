//Navigate to the application
//navigate to the login page
//enter valid credential and click on login button
//verify successfully login 

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/Login';
import { TestConfig } from '../test.config';


let loginPage: LoginPage;
let testConfig: TestConfig;

// before each hook
test.beforeEach(async ({ page }) => {
    testConfig = new TestConfig();
    await page.goto(testConfig.appUrl);

    loginPage = new LoginPage(page);

})

test("verify login page", async ({ page }) => {

    //verify valid credential login
    await loginPage.ispLoginpageExist();
    await loginPage.enterPhoneNumber(testConfig.phoneNumber);
    await loginPage.enterPassword(testConfig.password);
    await loginPage.clickLoginButton();
    await loginPage.verifyDashboard();

})


