import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ENV } from '../../config/env';

test('User should login successfully', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate(`${ENV.BASE_URL}/auth/login`);

    const dashboardPage = await loginPage.login(
        ENV.USERNAME,
        ENV.PASSWORD
    );

    await dashboardPage.verifyDashboardLoaded();

});