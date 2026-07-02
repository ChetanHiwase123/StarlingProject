import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { DashboardPage } from './DashboardPage';

export class LoginPage extends BasePage {

    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        super(page);

        this.usernameInput = page.locator('input[name="username"]');
        this.passwordInput = page.locator('input[name="password"]');
        this.loginButton = page.locator('button[type="submit"]');
        this.errorMessage = page.locator('.oxd-alert-content-text');
    }
async verifyInvalidCredentialsMessage() {
    await expect(this.errorMessage).toHaveText('Invalid credentials');
}

async open() {
        await this.navigate('/auth/login');
    }

    async login(USERNAME: string, PASSWORD: string): Promise<DashboardPage> {

    await this.usernameInput.fill(USERNAME);

    await this.passwordInput.fill(PASSWORD);

    await this.loginButton.click();

    return new DashboardPage(this.page);
}
}