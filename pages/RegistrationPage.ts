import { Page, Locator, expect } from '@playwright/test';

export class RegistrationPage {
    private readonly page: Page;

    // Locators
    private readonly txtFirstName: Locator;
    private readonly txtLastName: Locator;
    private readonly txtEmail: Locator;
    private readonly txtTelephone: Locator;
    private readonly txtPassword: Locator;
    private readonly txtPasswordConfirm: Locator;
    private readonly chkPrivacyPolicy: Locator;
    private readonly btnSubmit: Locator;
    private readonly msgAccountCreated: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.txtFirstName = page.getByPlaceholder('First Name');
        this.txtLastName = page.getByPlaceholder('Last Name');
        this.txtEmail = page.getByPlaceholder('E-Mail');
        this.txtTelephone = page.getByPlaceholder('Telephone');
        this.txtPassword = page.getByPlaceholder('Password', { exact: true });
        this.txtPasswordConfirm = page.getByPlaceholder('Password Confirm', { exact: true });
        this.chkPrivacyPolicy = page.getByRole('checkbox');
        this.btnSubmit = page.getByRole('button', { name: 'Continue' });
        this.msgAccountCreated = page.getByText('Your Account Has Been Created!');
    }

    /**
     * Verifies that the registration page is displayed
     * @returns Promise<boolean> - true if the registration page is displayed
     */
    async isRegistrationPageExists(): Promise<boolean> {
        try {
            await expect(this.txtFirstName).toBeVisible();
            return true;
        } catch (error) {
            console.log(`Error checking registration page: ${error}`);
            return false;
        }
    }

    /**
     * Fills the customer registration form
     * @param firstName - Customer first name
     * @param lastName - Customer last name
     * @param email - Customer email address
     * @param password - Customer password
     * @param telephone - Customer telephone
     * @returns Promise<void>
     */
    async fillRegistrationForm(firstName: string, lastName: string, email: string, password: string, telephone: string): Promise<void> {
        await this.txtFirstName.fill(firstName);
        await this.txtLastName.fill(lastName);
        await this.txtEmail.fill(email);
        await this.txtTelephone.fill(telephone);
        await this.txtPassword.fill(password);
        await this.txtPasswordConfirm.fill(password);
    }

    /**
     * Accepts the privacy policy checkbox
     * @returns Promise<void>
     */
    async acceptPrivacyPolicy(): Promise<void> {
        await this.chkPrivacyPolicy.check();
    }

    /**
     * Submits the registration form
     * @returns Promise<void>
     */
    async submit(): Promise<void> {
        await this.btnSubmit.click();
    }

    /**
     * Completes the customer registration flow
     * @param userData - Customer registration data
     * @returns Promise<void>
     */
    async completeRegistration(userData: { firstName: string; lastName: string; email: string; password: string; telephone: string }): Promise<void> {
        await this.fillRegistrationForm(userData.firstName, userData.lastName, userData.email, userData.password, userData.telephone);
        await this.acceptPrivacyPolicy();
        await this.submit();
    }

    /**
     * Verifies the account-created confirmation message
     * @returns Promise<boolean> - true if the confirmation is displayed
     */
    async isRegistrationSuccessMessageExists(): Promise<boolean> {
        try {
            await expect(this.msgAccountCreated).toBeVisible();
            return true;
        } catch (error) {
            console.log(`Error checking registration confirmation: ${error}`);
            return false;
        }
    }
}
