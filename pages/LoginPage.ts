import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { DashboardPage } from './DashboardPage';

export class LoginPage extends BasePage {

    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        super(page);

        this.usernameInput = page.locator('input[name="username"]');
        this.passwordInput = page.locator('input[name="password"]');
        this.loginButton = page.locator('button[type="submit"]');
    }

    async login(USERNAME: string, PASSWORD: string): Promise<DashboardPage> {

    await this.usernameInput.fill(USERNAME);

    await this.passwordInput.fill(PASSWORD);

    await this.loginButton.click();

    return new DashboardPage(this.page);
}
}