import { Page, Locator, expect } from '@playwright/test';

export class ProductPage {
    private readonly page: Page;

    // Locators
    private readonly btnAddToCart: Locator;
    private readonly alertSuccess: Locator;
    private readonly txtQuantity: Locator;
    private readonly productPrice: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.btnAddToCart = page.locator('#button-cart');
        this.alertSuccess = page.locator('.alert-success');
        this.txtQuantity = page.locator('#input-quantity');
        this.productPrice = page.locator('h2, .list-unstyled h2').first();
    }

    /**
     * Verifies that the product page is displayed
     * @returns Promise<boolean> - true if the product page is displayed
     */
    async isProductPageExists(): Promise<boolean> {
        try {
            await expect(this.btnAddToCart).toBeVisible();
            return true;
        } catch (error) {
            console.log(`Error checking product page: ${error}`);
            return false;
        }
    }

    /**
     * Sets the product quantity
     * @param quantity - Quantity to set
     * @returns Promise<void>
     */
    async setQuantity(quantity: string): Promise<void> {
        await this.txtQuantity.fill(quantity);
    }

    /**
     * Adds the product to the cart
     * @returns Promise<void>
     */
    async addToCart(): Promise<void> {
        await this.btnAddToCart.click();
    }

    /**
     * Verifies that the product-added success message is displayed
     * @returns Promise<boolean> - true if success message is displayed
     */
    async isAddToCartSuccess(): Promise<boolean> {
        try {
            await expect(this.alertSuccess).toBeVisible();
            return await this.alertSuccess.textContent().then(t => (t ?? '').toLowerCase().includes('success'));
        } catch (error) {
            console.log(`Error checking add to cart success: ${error}`);
            return false;
        }
    }

    /**
     * Gets the product price displayed on the page
     * @returns Promise<string> - product price text
     */
    async getProductPrice(): Promise<string> {
        try {
            const text = await this.productPrice.textContent();
            return (text ?? '').trim();
        } catch (error) {
            console.log(`Error getting product price: ${error}`);
            return '';
        }
    }
}
