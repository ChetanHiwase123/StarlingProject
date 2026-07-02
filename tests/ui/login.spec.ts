import { test } from '../../fixtures/testFixture';
import { ENV } from '../../config/env';
import loginData from '../../test-data/loginData.json';

test.describe('Login Module', () => {
    test.beforeEach(async ({ loginPage }) => {
        console.log('Opening Login Page');
        await loginPage.navigate(`${ENV.BASE_URL}/auth/login`);
    });

    test.afterEach(async () => {
        console.log('Test Completed');
    });

test('Verify valid login', async ({ loginPage }) => {
    await loginPage.open();
    
    const dashboardPage = await loginPage.login(
    loginData.validUser.username,
    loginData.validUser.password
);    
  /* const dashboardPage = await loginPage.login(
            ENV.USERNAME,
            ENV.PASSWORD
        );
        */
        await dashboardPage.verifyDashboardLoaded();
});

for (const user of loginData.invalidUsers) {
    test(user.name, async ({ loginPage }) => {
        await loginPage.login(user.username, user.password);
        await loginPage.verifyInvalidCredentialsMessage();
    });
}

});