import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly txtEmail: Locator;
    private readonly txtPassword: Locator;
    private readonly btnSubmit: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.txtEmail = page.getByPlaceholder('E-Mail');
        this.txtPassword = page.getByPlaceholder('Password', { exact: true });
        this.btnSubmit = page.getByRole('button', { name: 'Login' });
    }

    /**
     * Verifies that the login page is displayed
     * @returns Promise<boolean> - true if the login page is displayed
     */
    async isLoginPageExists(): Promise<boolean> {
        try {
            await expect(this.txtEmail).toBeVisible();
            return true;
        } catch (error) {
            console.log(`Error checking login page: ${error}`);
            return false;
        }
    }

    /**
     * Fills the customer login form
     * @param email - Customer email address
     * @param password - Customer password
     * @returns Promise<void>
     */
    async fillLoginForm(email: string, password: string): Promise<void> {
        await this.txtEmail.fill(email);
        await this.txtPassword.fill(password);
    }

    /**
     * Submits the login form
     * @returns Promise<void>
     */
    async submit(): Promise<void> {
        await this.btnSubmit.click();
    }

    /**
     * Performs the customer login
     * @param email - Customer email address
     * @param password - Customer password
     * @returns Promise<void>
     */
    async login(email: string, password: string): Promise<void> {
        await this.fillLoginForm(email, password);
        await this.submit();
    }

    /**
     * Verifies that the customer reached the My Account section after login
     * @returns Promise<boolean> - true if the My Account page is displayed
     */
    async isMyAccountPageExists(): Promise<boolean> {
        try {
            await this.page.waitForURL(/account\/account/);
            return true;
        } catch (error) {
            console.log(`Error checking my account page: ${error}`);
            return false;
        }
    }
}
