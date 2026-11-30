import { Page, Locator } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { RegistrationPage } from './RegistrationPage';
import { ProductPage } from './ProductPage';
import { CartPage } from './CartPage';

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly linkMyAccount: Locator;
    private readonly linkRegister: Locator;
    private readonly linkLogin: Locator;
    private readonly linkLogout: Locator;
    private readonly txtSearch: Locator;
    private readonly btnSearch: Locator;
    private readonly linkShoppingCart: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.linkMyAccount = page.locator('a[title="My Account"]');
        this.linkRegister = page.getByRole('link', { name: 'Register', exact: true });
        this.linkLogin = page.getByRole('link', { name: 'Login', exact: true }).first();
        this.linkLogout = page.getByRole('link', { name: 'Logout', exact: true }).first();
        this.txtSearch = page.locator('input[name="search"]');
        this.btnSearch = page.locator('#search button, button.btn-default.btn-lg');
        this.linkShoppingCart = page.getByRole('link', { name: 'Shopping Cart' }).first();
    }

    /**
     * Navigates to the My Account section to start the registration flow
     * @returns Promise<RegistrationPage> - Instance of the next page
     */
    async clickMyAccount(): Promise<RegistrationPage> {
        await this.linkMyAccount.click();
        return new RegistrationPage(this.page);
    }

    /**
     * Navigates to the registration page from the My Account section
     * @returns Promise<RegistrationPage> - Instance of the next page
     */
    async clickRegister(): Promise<RegistrationPage> {
        await this.linkRegister.click();
        return new RegistrationPage(this.page);
    }

    /**
     * Navigates to the login page from the My Account section
     * @returns Promise<LoginPage> - Instance of the next page
     */
    async clickLogin(): Promise<LoginPage> {
        await this.linkLogin.click();
        return new LoginPage(this.page);
    }

    /**
     * Logs out the current customer from the account menu
     * @returns Promise<void>
     */
    async clickLogout(): Promise<void> {
        await this.linkMyAccount.click();
        await this.linkLogout.click();
    }

    /**
     * Searches for a product using the global search
     * @param productName - Product name to search
     * @returns Promise<void>
     */
    async searchProduct(productName: string): Promise<void> {
        await this.txtSearch.fill(productName);
        await this.btnSearch.click();
    }

    /**
     * Opens a product from search results
     * @param productName - Product name to open
     * @returns Promise<ProductPage> - Instance of the product page
     */
    async openProduct(productName: string): Promise<ProductPage> {
        await this.page.getByRole('link', { name: productName }).first().click();
        return new ProductPage(this.page);
    }

    /**
     * Opens the shopping cart page
     * @returns Promise<CartPage> - Instance of the cart page
     */
    async openShoppingCart(): Promise<CartPage> {
        await this.linkShoppingCart.click();
        return new CartPage(this.page);
    }

    /**
     * Verifies that the current page is the home page
     * @returns Promise<boolean> - true if home page is displayed
     */
    async isHomePageExists(): Promise<boolean> {
        try {
            return this.page.url().includes('route=common/home');
        } catch {
            return false;
        }
    }
}
