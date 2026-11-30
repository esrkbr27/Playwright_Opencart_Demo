import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('FakeStore Carts API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const CART_ID = Number(process.env.CART_ID || 1);
    const USER_ID = Number(process.env.USER_ID || 1);
    const LIMIT = Number(process.env.LIMIT || 5);
    const START_DATE = process.env.START_DATE || '2019-12-10';
    const END_DATE = process.env.END_DATE || '2020-10-10';

    test('GET - All Carts @master @sanity @regression @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CARTS}`);
        expect(response.status(), 'Expected GET all carts to return status 200').toBe(200);

        const carts = await response.json();
        expect(Array.isArray(carts), 'Carts response should be an array').toBeTruthy();
        expect(carts.length, 'Carts array should not be empty').toBeGreaterThan(0);
    });

    test('GET - Cart by ID @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
        const response = await request.get(`${BASE_URL}${endpoint}`);
        expect(response.status(), 'Expected GET cart by ID to return status 200').toBe(200);

        const cart = await response.json();
        expect(cart.id, 'Returned cart ID should match requested ID').toBe(CART_ID);
        expect(typeof cart.userId, 'Cart userId should be a number').toBe('number');
        expect(Array.isArray(cart.products), 'Cart products should be an array').toBeTruthy();
    });

    test('GET - Carts by Date Range @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_CARTS_BY_DATE_RANGE
            .replace('{startdate}', START_DATE)
            .replace('{enddate}', END_DATE);
        const response = await request.get(`${BASE_URL}${endpoint}`);
        expect(response.status(), 'Expected GET carts by date range to return status 200').toBe(200);

        const carts = await response.json();
        expect(Array.isArray(carts), 'Date-range carts response should be an array').toBeTruthy();

        const start = new Date(START_DATE).getTime();
        const end = new Date(END_DATE).getTime();
        for (const cart of carts) {
            const cartDate = new Date(cart.date).getTime();
            expect(cartDate, `Cart ${cart.id} date should be within requested range`).toBeGreaterThanOrEqual(start);
            expect(cartDate, `Cart ${cart.id} date should be within requested range`).toBeLessThanOrEqual(end);
        }
    });

    test('GET - User Cart @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_USER_CART.replace('{userId}', String(USER_ID));
        const response = await request.get(`${BASE_URL}${endpoint}`);
        expect(response.status(), 'Expected GET user cart to return status 200').toBe(200);

        const carts = await response.json();
        expect(Array.isArray(carts), 'User carts response should be an array').toBeTruthy();
        for (const cart of carts) {
            expect(cart.userId, `Cart ${cart.id} should belong to requested user`).toBe(USER_ID);
        }
    });

    test('GET - Carts with Limit @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_CARTS_WITH_LIMIT.replace('{limit}', String(LIMIT));
        const response = await request.get(`${BASE_URL}${endpoint}`);
        expect(response.status(), 'Expected GET carts with limit to return status 200').toBe(200);

        const carts = await response.json();
        expect(Array.isArray(carts), 'Limited carts response should be an array').toBeTruthy();
        expect(carts.length, 'Limited carts count should match requested limit').toBe(LIMIT);
    });

    test('GET - Sort Carts Ascending and Descending @master @regression @api', async ({ request }) => {
        const ascEndpoint = Routes.GET_CARTS_SORTED.replace('{order}', 'asc');
        const ascResponse = await request.get(`${BASE_URL}${ascEndpoint}`);
        expect(ascResponse.status(), 'Expected ascending cart sort to return status 200').toBe(200);
        const ascCarts = await ascResponse.json();
        const ascIds = ascCarts.map((c: any) => c.id);
        const ascSorted = [...ascIds].sort((a: number, b: number) => a - b);
        expect(ascIds, 'Cart IDs should be in ascending order').toEqual(ascSorted);

        const descEndpoint = Routes.GET_CARTS_SORTED.replace('{order}', 'desc');
        const descResponse = await request.get(`${BASE_URL}${descEndpoint}`);
        expect(descResponse.status(), 'Expected descending cart sort to return status 200').toBe(200);
        const descCarts = await descResponse.json();
        const descIds = descCarts.map((c: any) => c.id);
        const descSorted = [...descIds].sort((a: number, b: number) => b - a);
        expect(descIds, 'Cart IDs should be in descending order').toEqual(descSorted);
    });

    test('POST - Create Cart @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateCartPayload(USER_ID);
        const response = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: payload });
        expect(response.status(), 'Expected cart creation to return status 201').toBe(201);

        const createdCart = await response.json();
        expect(createdCart.id, 'Created cart should return an id').toBeTruthy();
        expect(createdCart.userId, 'Created cart userId should match payload').toBe(payload.userId);
        expect(Array.isArray(createdCart.products), 'Created cart products should be an array').toBeTruthy();
        expect(createdCart.products.length, 'Created cart should contain submitted products').toBe(payload.products.length);
    });

    test('PUT - Update Cart @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUpdatedCartPayload(USER_ID);
        payload.products[0].quantity = payload.products[0].quantity + 1;
        const endpoint = Routes.UPDATE_CART.replace('{id}', String(CART_ID));
        const response = await request.put(`${BASE_URL}${endpoint}`, { data: payload });
        expect(response.status(), 'Expected cart update to return status 200').toBe(200);

        const updatedCart = await response.json();
        expect(updatedCart, 'Updated cart response should be an object').toBeTruthy();
        if (updatedCart.id !== undefined) {
            expect(updatedCart.id, 'Updated cart ID should match requested ID when returned').toBe(CART_ID);
        }
        if (Array.isArray(updatedCart.products) && updatedCart.products.length > 0) {
            expect(updatedCart.products[0].quantity, 'Updated cart should reflect changed quantity').toBe(payload.products[0].quantity);
        }
    });

    test('DELETE - Delete Cart @master @regression @api', async ({ request }) => {
        const endpoint = Routes.DELETE_CART.replace('{id}', String(CART_ID));
        const response = await request.delete(`${BASE_URL}${endpoint}`);
        expect(response.status(), 'Expected cart deletion to return status 200').toBe(200);

        const responseBody = await response.json();
        expect(responseBody, 'Delete cart response should not be null').toBeTruthy();
        if (responseBody.id !== undefined) {
            expect(responseBody.id, 'Deleted cart ID should match requested ID when returned').toBe(CART_ID);
        }
    });
});
