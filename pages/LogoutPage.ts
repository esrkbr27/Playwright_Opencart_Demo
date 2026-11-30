import { Page, Locator, expect } from '@playwright/test';

export class LogoutPage {
    private readonly page: Page;

    // Locators
    private readonly headingLogout: Locator;
    private readonly btnContinue: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.headingLogout = page.getByRole('heading', { name: 'Account Logout' });
        this.btnContinue = page.locator('a.btn.btn-primary, .buttons a');
    }

    /**
     * Verifies that the logout confirmation page is displayed
     * @returns Promise<boolean> - true if the logout confirmation is displayed
     */
    async isLogoutConfirmationExists(): Promise<boolean> {
        try {
            await expect(this.headingLogout).toBeVisible();
            return true;
        } catch (error) {
            console.log(`Error checking logout confirmation: ${error}`);
            return false;
        }
    }

    /**
     * Clicks the continue button on the logout confirmation page
     * @returns Promise<void>
     */
    async clickContinue(): Promise<void> {
        await this.btnContinue.click();
    }
}
