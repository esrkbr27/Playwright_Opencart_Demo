import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('FakeStore API Workflow Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USER_ID = Number(process.env.USER_ID || 1);

    test('Product CRUD Workflow @master @regression @api @end-to-end', async ({ request }) => {
        const createPayload = RandomDataUtil.generateProductPayload();
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, { data: createPayload });
        expect(createResponse.status(), 'Expected product workflow create to return status 201').toBe(201);
        const createdProduct = await createResponse.json();
        expect(createdProduct.id, 'Workflow created product should return an id').toBeTruthy();
        const productId = createdProduct.id;

        const updatePayload = RandomDataUtil.generateUpdatedProductPayload();
        const updateEndpoint = Routes.UPDATE_PRODUCT.replace('{id}', String(productId));
        const updateResponse = await request.put(`${BASE_URL}${updateEndpoint}`, { data: updatePayload });
        expect(updateResponse.status(), 'Expected product workflow update to return status 200').toBe(200);
        const updatedProduct = await updateResponse.json();
        expect(updatedProduct.id, 'Workflow updated product ID should match created ID').toBe(productId);
        expect(updatedProduct.title, 'Workflow updated product title should match payload').toBe(updatePayload.title);
        expect(updatedProduct.price, 'Workflow updated product price should match payload').toBe(updatePayload.price);

        const deleteEndpoint = Routes.DELETE_PRODUCT.replace('{id}', String(productId));
        const deleteResponse = await request.delete(`${BASE_URL}${deleteEndpoint}`);
        expect(deleteResponse.status(), 'Expected product workflow delete to return status 200').toBe(200);
    });

    test('User CRUD Workflow @master @regression @api @end-to-end', async ({ request }) => {
        const createPayload = RandomDataUtil.generateUserPayload();
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: createPayload });
        expect(createResponse.status(), 'Expected user workflow create to return status 201').toBe(201);
        const createdUser = await createResponse.json();
        expect(createdUser.id, 'Workflow created user should return an id').toBeTruthy();
        const userId = createdUser.id;

        const updatePayload = RandomDataUtil.generateUserUpdatePayload();
        const updateEndpoint = Routes.UPDATE_USER.replace('{id}', String(userId));
        const updateResponse = await request.put(`${BASE_URL}${updateEndpoint}`, { data: updatePayload });
        expect(updateResponse.status(), 'Expected user workflow update to return status 200').toBe(200);
        const updatedUser = await updateResponse.json();
        if (updatedUser.email !== undefined) {
            expect(updatedUser.email, 'Workflow updated user email should match payload').toBe(updatePayload.email);
        }
        if (updatedUser.username !== undefined) {
            expect(updatedUser.username, 'Workflow updated user username should match payload').toBe(updatePayload.username);
        }

        const deleteEndpoint = Routes.DELETE_USER.replace('{id}', String(userId));
        const deleteResponse = await request.delete(`${BASE_URL}${deleteEndpoint}`);
        expect(deleteResponse.status(), 'Expected user workflow delete to return status 200').toBe(200);
    });

    test('Cart CRUD Workflow @master @regression @api @end-to-end', async ({ request }) => {
        const createPayload = RandomDataUtil.generateCartPayload(USER_ID);
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: createPayload });
        expect(createResponse.status(), 'Expected cart workflow create to return status 201').toBe(201);
        const createdCart = await createResponse.json();
        expect(createdCart.id, 'Workflow created cart should return an id').toBeTruthy();
        expect(createdCart.userId, 'Workflow created cart userId should match payload').toBe(createPayload.userId);
        expect(Array.isArray(createdCart.products), 'Workflow created cart products should be an array').toBeTruthy();
        const cartId = createdCart.id;

        const updatePayload = RandomDataUtil.generateUpdatedCartPayload(USER_ID);
        updatePayload.products[0].quantity = updatePayload.products[0].quantity + 1;
        const updateEndpoint = Routes.UPDATE_CART.replace('{id}', String(cartId));
        const updateResponse = await request.put(`${BASE_URL}${updateEndpoint}`, { data: updatePayload });
        expect(updateResponse.status(), 'Expected cart workflow update to return status 200').toBe(200);
        const updatedCart = await updateResponse.json();
        if (Array.isArray(updatedCart.products) && updatedCart.products.length > 0) {
            expect(updatedCart.products[0].quantity, 'Workflow updated cart quantity should match payload').toBe(updatePayload.products[0].quantity);
        }

        const deleteEndpoint = Routes.DELETE_CART.replace('{id}', String(cartId));
        const deleteResponse = await request.delete(`${BASE_URL}${deleteEndpoint}`);
        expect(deleteResponse.status(), 'Expected cart workflow delete to return status 200').toBe(200);
    });
});
