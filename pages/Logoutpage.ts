import { Page, expect, Locator } from '@playwright/test';

export class LogoutPage {
    private readonly page: Page;

    //locators variable 
    private logoutButton: Locator;
    private Anticon: Locator;

    //constructor
    constructor(page: Page) {
        this.page = page;
        this.logoutButton = this.page.locator('.anticon.anticon-down > svg');
        this.Anticon = this.page.getByText('Logout');


    }

    //action methods
    async clickLogoutButton() {
        await this.logoutButton.click();
    }
    async clickAnticon() {
        await this.Anticon.click();
    }
}