import { Page, expect, Locator } from '@playwright/test';

export class HomePage {

    private readonly page: Page;

    //locators variable 


    private levelDashboard: Locator;
    private ActivityReport: Locator;
    private Milan: Locator;

    //constructor
    constructor(page: Page) {
        this.page = page;

        this.levelDashboard = page.getByRole('heading', { name: ' VALAY - Level Dashboard' })
        this.ActivityReport = page.getByRole('heading', { name: ' Activity Reports' })
        this.Milan = page.getByRole('heading', { name: ' MILAN Under VALAY' })
    }

    //action methods
    async clickLevelDashboard() {
        await this.levelDashboard.click();
    }
    async clickActivityReport() {
        await this.ActivityReport.click();
    }
    async clickMilan() {
        await this.Milan.click();
    }
}

