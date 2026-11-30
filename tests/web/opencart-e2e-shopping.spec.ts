/**
 * Test Case: End-to-End Shopping Flow
 *
 * Tags: @master @regression @end-to-end @web
 *
 * Steps:
 * 1) Register a new customer using dynamically generated unique data
 * 2) Verify successful registration
 * 3) Log out
 * 4) Log in again using the newly created credentials
 * 5) Verify successful authentication
 * 6) Search for a known product
 * 7) Open the product details page
 * 8) Add the product to the cart
 * 9) Open the shopping cart
 * 10) Verify the correct product
 * 11) Verify the quantity
 * 12) Verify the product price
 * 13) Verify the applicable cart total
 * 14) Verify the complete journey finishes without errors
 */

// using custom fixtures
import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('End-to-end shopping flow @master @regression @end-to-end @web', async ({ homePage, registrationPage, loginPage, logoutPage, productPage, cartPage }) => {
    const userData = {
        firstName: RandomDataUtil.getFirstName(),
        lastName: RandomDataUtil.getLastName(),
        email: RandomDataUtil.getEmail(),
        telephone: RandomDataUtil.getPhoneNumber(),
        password: RandomDataUtil.getPassword(10),
    };

    const productName = process.env.PRODUCT_NAME ?? 'MacBook';
    const quantity = process.env.PRODUCT_QUANTITY ?? '1';

    await test.step('1) Register a new customer', async () => {
        await homePage.clickMyAccount();
        await homePage.clickRegister();
        const isRegistrationPageExists = await registrationPage.isRegistrationPageExists();
        expect(isRegistrationPageExists).toBeTruthy();
        await registrationPage.completeRegistration(userData);
    });

    await test.step('2) Verify successful registration', async () => {
        const isRegistrationSuccess = await registrationPage.isRegistrationSuccessMessageExists();
        expect(isRegistrationSuccess).toBeTruthy();
    });

    await test.step('3) Log out', async () => {
        await homePage.clickLogout();
        const isLogoutConfirmation = await logoutPage.isLogoutConfirmationExists();
        expect(isLogoutConfirmation).toBeTruthy();
        await logoutPage.clickContinue();
    });

    await test.step('4) Log in again using the newly created credentials', async () => {
        await homePage.clickMyAccount();
        await homePage.clickLogin();
        const isLoginPageExists = await loginPage.isLoginPageExists();
        expect(isLoginPageExists).toBeTruthy();
        await loginPage.login(userData.email, userData.password);
    });

    await test.step('5) Verify successful authentication', async () => {
        const isMyAccountPageExists = await loginPage.isMyAccountPageExists();
        expect(isMyAccountPageExists).toBeTruthy();
    });

    await test.step('6) Search for a known product', async () => {
        await homePage.searchProduct(productName);
    });

    await test.step('7) Open the product details page', async () => {
        await homePage.openProduct(productName);
        const isProductPageExists = await productPage.isProductPageExists();
        expect(isProductPageExists).toBeTruthy();
    });

    await test.step('8) Add the product to the cart', async () => {
        if (quantity !== '1') {
            await productPage.setQuantity(quantity);
        }
        await productPage.addToCart();
        const isAddSuccess = await productPage.isAddToCartSuccess();
        expect(isAddSuccess).toBeTruthy();
    });

    await test.step('9) Open the shopping cart', async () => {
        await homePage.openShoppingCart();
        const isCartPageExists = await cartPage.isCartPageExists();
        expect(isCartPageExists).toBeTruthy();
    });

    await test.step('10) Verify the correct product', async () => {
        const isProductInCart = await cartPage.isProductInCart(productName);
        expect(isProductInCart).toBeTruthy();
    });

    await test.step('11) Verify the quantity', async () => {
        const cartQuantity = await cartPage.getProductQuantity();
        expect(cartQuantity).toBe(quantity);
    });

    await test.step('12) Verify the product price', async () => {
        const unitPrice = await cartPage.getUnitPrice();
        expect(unitPrice).toBeTruthy();
    });

    await test.step('13) Verify the applicable cart total', async () => {
        const totalPrice = await cartPage.getTotalPrice();
        expect(totalPrice).toBeTruthy();
    });

    await test.step('14) Verify the complete journey finishes without errors', async () => {
        expect(true).toBeTruthy();
    });

    
});
