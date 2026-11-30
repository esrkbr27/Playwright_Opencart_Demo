/**
 * Test Case: User Registration Flow
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Navigate to My Account -> Register
 * 2) Verify that the registration page is displayed
 * 3) Complete the customer registration
 * 4) Verify the account-created confirmation
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('User registration test @master @sanity @regression @web', async ({ homePage, registrationPage }) => {
    const userData = {
        firstName: RandomDataUtil.getFirstName(),
        lastName: RandomDataUtil.getLastName(),
        email: RandomDataUtil.getEmail(),
        telephone: RandomDataUtil.getPhoneNumber(),
        password: RandomDataUtil.getPassword(10),
    };

    await test.step('1) Navigate to My Account -> Register', async () => {
        await homePage.clickMyAccount();
        await homePage.clickRegister();
    });

    await test.step('2) Verify that the registration page is displayed', async () => {
        const isRegistrationPageExists = await registrationPage.isRegistrationPageExists();
        expect(isRegistrationPageExists).toBeTruthy();
    });

    await test.step('3) Complete the customer registration', async () => {
        await registrationPage.completeRegistration(userData);
    });

    await test.step('4) Verify the account-created confirmation', async () => {
        const isRegistrationSuccess = await registrationPage.isRegistrationSuccessMessageExists();
        expect(isRegistrationSuccess).toBeTruthy();
    });

    console.log('✅ ✔️ Completed successfully!');
});
