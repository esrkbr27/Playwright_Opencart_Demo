/**
 * Test Case: Valid Login Flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Navigate to My Account -> Login
 * 2) Verify that the login page is displayed
 * 3) Enter valid customer credentials and submit the login form
 * 4) Verify successful authentication and account access
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../utils/helper';

test('User login test @master @sanity @regression @web', async ({ homePage, loginPage }) => {
    const { email, password } = Helper.getLoginDetails();

    await test.step('1) Navigate to My Account -> Login', async () => {
        await homePage.clickMyAccount();
        await homePage.clickLogin();
    });

    await test.step('2) Verify that the login page is displayed', async () => {
        const isLoginPageExists = await loginPage.isLoginPageExists();
        expect(isLoginPageExists).toBeTruthy();
    });

    await test.step('3) Enter valid customer credentials and submit', async () => {
        await loginPage.login(email, password);
    });

    await test.step('4) Verify successful authentication', async () => {
        const isMyAccountPageExists = await loginPage.isMyAccountPageExists();
        expect(isMyAccountPageExists).toBeTruthy();
    });


});
