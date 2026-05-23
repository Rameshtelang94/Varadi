import{test,Page,Expect} from '@playwright/test';
import { LogoutPage } from '../pages/Logoutpage';
import { LoginPage } from '../pages/Login';
import { TestConfig } from '../test.config';    

let logoutPage: LogoutPage;
let loginPage: LoginPage;
let testConfig: TestConfig; 
test.beforeEach(async ({ page }) => {
    testConfig = new TestConfig();
    await page.goto(testConfig.appUrl);
});

test.afterEach(async ({ page }) => {
    await page.close();
})
test("verify logout functionality", async ({ page }) => {

    //Step 1: Login to the application
    loginPage = new LoginPage(page);
    await loginPage.enterPhoneNumber(testConfig.phoneNumber);
    await loginPage.enterPassword(testConfig.password);
    await loginPage.clickLoginButton();
    //  step 2: Click on logout button
    logoutPage = new LogoutPage(page);
    await logoutPage.clickLogoutButton();
    await logoutPage.clickAnticon();

    console.log("Logout functionality is verified successfully");
})
