import { Page, test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/Login';
import { TestConfig } from '../test.config';


// Declare Shared variable 
let homePage: HomePage;
let loginPage: LoginPage;
let testConfig: TestConfig;

// before each hook
test.beforeEach(async ({ page }) => {
    testConfig = new TestConfig();
    await page.goto(testConfig.appUrl); //Navigate to the application

    // Initialize page objects

    loginPage = new LoginPage(page);
    homePage = new HomePage(page);
})

// after each hook

test.afterEach(async ({ page }) => {
    await page.close(); // close the browser after each test
})

test("verify home page", async ({ page }) => {

    //Step 1: Login to the application

    await loginPage.enterPhoneNumber(testConfig.phoneNumber);
    await loginPage.enterPassword(testConfig.password);
    await loginPage.clickLoginButton();
    // Step 2: Verify home page

    await loginPage.verifyDashboard();

    //Step 3: Verify home page

    await homePage.clickLevelDashboard();
    await homePage.clickActivityReport();
    await homePage.clickMilan();
    console.log("Home page is verified successfully");
})
