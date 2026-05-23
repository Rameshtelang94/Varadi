import { Page, expect, Locator } from '@playwright/test';

export class LoginPage {

    private readonly page: Page;

    //locators

    private PhoneNumber: Locator;
    private Password: Locator;
    private LoginButton: Locator;
    private Dashboard: Locator;
    private ErrorMessage: Locator;

    // Constructors
    constructor(page: Page) {
        this.page = page;
        this.PhoneNumber = page.getByRole('textbox', { name: '* Email or Phone' });
        this.Password = page.getByRole('textbox', { name: '* Password' });
        this.LoginButton = page.getByRole('button', { name: 'Login now' });
        this.Dashboard = page.getByText('Dashboard', { exact: true });
        this.ErrorMessage = page.locator('.toast, .alert, [role="alert"], .notification, .error-message, .ant-message-notice-content').first();
    }
    //action methods 
    async ispLoginpageExist() {
        await expect(this.page).toHaveURL("https://itmilanblr.co.in/varadi/");
        return true;


    }
    async enterPhoneNumber(phoneNumber: string) {
        await this.PhoneNumber.fill(phoneNumber);
    }

    async enterPassword(password: string) {
        await this.Password.fill(password);

    }
    async clickLoginButton() {
        await this.LoginButton.click();

    }
    async verifyDashboard() {
        await expect(this.Dashboard).toBeVisible();
    }
    async verifyLoginError() {
        await expect(this.ErrorMessage).toBeVisible();
    }


}
