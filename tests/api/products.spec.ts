import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('FakeStore Products API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const PRODUCT_ID = Number(process.env.PRODUCT_ID || 1);
    const LIMIT = Number(process.env.LIMIT || 5);
    const CATEGORY = 'electronics';

    function assertProductShape(product: any, messagePrefix: string): void {
        expect(product, `${messagePrefix} should be an object`).toBeTruthy();
        expect(typeof product.id, `${messagePrefix}.id should be a number`).toBe('number');
        expect(typeof product.title, `${messagePrefix}.title should be a string`).toBe('string');
        expect(typeof product.price, `${messagePrefix}.price should be a number`).toBe('number');
        expect(typeof product.category, `${messagePrefix}.category should be a string`).toBe('string');
        expect(typeof product.image, `${messagePrefix}.image should be a string`).toBe('string');
    }

    test('GET - All Products @master @sanity @regression @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`);
        expect(response.status(), 'Expected GET all products to return status 200').toBe(200);

        const products = await response.json();
        expect(Array.isArray(products), 'Products response should be an array').toBeTruthy();
        expect(products.length, 'Products array should not be empty').toBeGreaterThan(0);

        for (const product of products) {
            assertProductShape(product, 'Product');
            expect(typeof product.description, 'Product.description should be a string').toBe('string');
        }
    });

    test('GET - Product by ID @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
        const response = await request.get(`${BASE_URL}${endpoint}`);
        expect(response.status(), 'Expected GET product by ID to return status 200').toBe(200);

        const product = await response.json();
        expect(product.id, 'Returned product ID should match requested ID').toBe(PRODUCT_ID);
        assertProductShape(product, 'Requested product');
        expect(typeof product.description, 'Requested product.description should be a string').toBe('string');
    });

    test('GET - Products with Limit @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_PRODUCTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
        const response = await request.get(`${BASE_URL}${endpoint}`);
        expect(response.status(), 'Expected GET products with limit to return status 200').toBe(200);

        const products = await response.json();
        expect(Array.isArray(products), 'Limited products response should be an array').toBeTruthy();
        expect(products.length, 'Limited products count should match requested limit').toBe(LIMIT);
    });

    test('GET - Sort Products Ascending @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'asc');
        const response = await request.get(`${BASE_URL}${endpoint}`);
        expect(response.status(), 'Expected ascending sort to return status 200').toBe(200);

        const products = await response.json();
        expect(Array.isArray(products), 'Sorted products response should be an array').toBeTruthy();
        const ids = products.map((p: any) => p.id);
        const sortedIds = [...ids].sort((a: number, b: number) => a - b);
        expect(ids, 'Product IDs should be in ascending order').toEqual(sortedIds);
    });

    test('GET - Sort Products Descending @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_PRODUCTS_SORTED.replace('{order}', 'desc');
        const response = await request.get(`${BASE_URL}${endpoint}`);
        expect(response.status(), 'Expected descending sort to return status 200').toBe(200);

        const products = await response.json();
        expect(Array.isArray(products), 'Sorted products response should be an array').toBeTruthy();
        const ids = products.map((p: any) => p.id);
        const sortedIds = [...ids].sort((a: number, b: number) => b - a);
        expect(ids, 'Product IDs should be in descending order').toEqual(sortedIds);
    });

    test('GET - All Product Categories @master @regression @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CATEGORIES}`);
        expect(response.status(), 'Expected GET all categories to return status 200').toBe(200);

        const categories = await response.json();
        expect(Array.isArray(categories), 'Categories response should be an array').toBeTruthy();
        expect(categories.length, 'Categories array should not be empty').toBeGreaterThan(0);
        for (const category of categories) {
            expect(typeof category, 'Each category should be a string').toBe('string');
            expect(category.trim().length, 'Category should not be empty').toBeGreaterThan(0);
        }
    });

    test('GET - Products by Category @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_PRODUCTS_BY_CATEGORY.replace('{category}', CATEGORY);
        const response = await request.get(`${BASE_URL}${endpoint}`);
        expect(response.status(), 'Expected GET products by category to return status 200').toBe(200);

        const products = await response.json();
        expect(Array.isArray(products), 'Category products response should be an array').toBeTruthy();
        expect(products.length, 'Category products array should not be empty').toBeGreaterThan(0);
        for (const product of products) {
            expect(product.category, `Product ${product.id} should belong to requested category`).toBe(CATEGORY);
        }
    });

    test('POST - Create Product @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateProductPayload();
        const response = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, { data: payload });
        expect(response.status(), 'Expected product creation to return status 201').toBe(201);

        const createdProduct = await response.json();
        expect(createdProduct.id, 'Created product should return an id').toBeTruthy();
        expect(createdProduct.title, 'Created product title should match payload').toBe(payload.title);
        expect(createdProduct.price, 'Created product price should match payload').toBe(payload.price);
        expect(createdProduct.description, 'Created product description should match payload').toBe(payload.description);
        expect(createdProduct.image, 'Created product image should match payload').toBe(payload.image);
        expect(createdProduct.category, 'Created product category should match payload').toBe(payload.category);
    });

    test('PUT - Update Product @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUpdatedProductPayload();
        const endpoint = Routes.UPDATE_PRODUCT.replace('{id}', String(PRODUCT_ID));
        const response = await request.put(`${BASE_URL}${endpoint}`, { data: payload });
        expect(response.status(), 'Expected product update to return status 200').toBe(200);

        const updatedProduct = await response.json();
        expect(updatedProduct.id, 'Updated product ID should match requested ID').toBe(PRODUCT_ID);
        expect(updatedProduct.title, 'Updated product title should match payload').toBe(payload.title);
        expect(updatedProduct.price, 'Updated product price should match payload').toBe(payload.price);
        expect(updatedProduct.description, 'Updated product description should match payload').toBe(payload.description);
        expect(updatedProduct.image, 'Updated product image should match payload').toBe(payload.image);
        expect(updatedProduct.category, 'Updated product category should match payload').toBe(payload.category);
    });

    test('DELETE - Delete Product @master @regression @api', async ({ request }) => {
        const endpoint = Routes.DELETE_PRODUCT.replace('{id}', String(PRODUCT_ID));
        const response = await request.delete(`${BASE_URL}${endpoint}`);
        expect(response.status(), 'Expected product deletion to return status 200').toBe(200);

        const responseBody = await response.json();
        expect(responseBody, 'Delete product response should not be null').toBeTruthy();
        if (responseBody.id !== undefined) {
            expect(responseBody.id, 'Deleted product ID should match requested ID when returned').toBe(PRODUCT_ID);
        }
    });
});
