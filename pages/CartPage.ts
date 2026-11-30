import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
    private readonly page: Page;

    // Locators
    private readonly cartTable: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.cartTable = page.locator('#content form, .table-responsive').first();
    }

    /**
     * Verifies that the shopping cart page is displayed
     * @returns Promise<boolean> - true if the cart page is displayed
     */
    async isCartPageExists(): Promise<boolean> {
        try {
            await expect(this.cartTable).toBeVisible();
            return true;
        } catch (error) {
            console.log(`Error checking cart page: ${error}`);
            return false;
        }
    }

    /**
     * Verifies that the expected product is present in the cart
     * @param productName - Expected product name
     * @returns Promise<boolean> - true if product is present
     */
    async isProductInCart(productName: string): Promise<boolean> {
        try {
            const productLink = this.page.locator('#content').getByRole('link', { name: productName }).first();
            await expect(productLink).toBeVisible();
            return true;
        } catch (error) {
            console.log(`Error checking product in cart: ${error}`);
            return false;
        }
    }

    /**
     * Gets the quantity value for the cart item
     * @returns Promise<string> - quantity value
     */
    async getProductQuantity(): Promise<string> {
        try {
            const qtyInput = this.page.locator('input[name*="quantity"]').first();
            await expect(qtyInput).toBeVisible();
            return await qtyInput.inputValue();
        } catch (error) {
            console.log(`Error getting cart quantity: ${error}`);
            return '';
        }
    }

    /**
     * Gets the unit price for the cart item
     * @returns Promise<string> - unit price text
     */
    async getUnitPrice(): Promise<string> {
        try {
            const rows = this.page.locator('#content table tbody tr');
            const count = await rows.count();
            if (count === 0) return '';
            const priceCell = rows.first().locator('td').nth(4);
            const text = await priceCell.textContent();
            return (text ?? '').trim();
        } catch (error) {
            console.log(`Error getting unit price: ${error}`);
            return '';
        }
    }

    /**
     * Gets the total price for the cart item row
     * @returns Promise<string> - total price text
     */
    async getTotalPrice(): Promise<string> {
        try {
            const rows = this.page.locator('#content table tbody tr');
            const count = await rows.count();
            if (count === 0) return '';
            const totalCell = rows.first().locator('td').nth(5);
            const text = await totalCell.textContent();
            return (text ?? '').trim();
        } catch (error) {
            console.log(`Error getting total price: ${error}`);
            return '';
        }
    }
}
