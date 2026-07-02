import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {

    readonly dashboardHeading: Locator;
    readonly userDropdown: Locator;

    constructor(page: Page) {
        super(page);

        this.dashboardHeading = page.getByRole('heading', {
            name: 'Dashboard'
        });

        this.userDropdown = page.locator('.oxd-userdropdown');
    }

    async verifyDashboardLoaded() {
        await expect(this.dashboardHeading).toBeVisible();
    }

    async verifyUserMenuVisible() {
        await expect(this.userDropdown).toBeVisible();
    }
}