import { test, expect } from '@playwright/test';
import Ajv from 'ajv';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { DataProvider } from '../../utils/DataReader';

dotenv.config();

test.describe('FakeStore Schema Validation API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const PRODUCT_ID = Number(process.env.PRODUCT_ID || 1);
    const USER_ID = Number(process.env.USER_ID || 1);
    const CART_ID = Number(process.env.CART_ID || 1);
    const ajv = new Ajv({ allErrors: true });

    test('GET - Product Response Schema @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_PRODUCT_BY_ID.replace('{id}', String(PRODUCT_ID));
        const response = await request.get(`${BASE_URL}${endpoint}`);
        expect(response.status(), 'Expected product schema request to return status 200').toBe(200);

        const responseBody = await response.json();
        const schema = DataProvider.readJson('./api/schemas/product_api_schema.json');
        const validate = ajv.compile(schema);
        const isValid = validate(responseBody);

        expect(isValid, `Product schema validation failed: ${ajv.errorsText(validate.errors)}`).toBeTruthy();
    });

    test('GET - User Response Schema @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
        const response = await request.get(`${BASE_URL}${endpoint}`);
        expect(response.status(), 'Expected user schema request to return status 200').toBe(200);

        const responseBody = await response.json();
        const schema = DataProvider.readJson('./api/schemas/user_api_schema.json');
        const validate = ajv.compile(schema);
        const isValid = validate(responseBody);

        expect(isValid, `User schema validation failed: ${ajv.errorsText(validate.errors)}`).toBeTruthy();
    });

    test('GET - Cart Response Schema @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_CART_BY_ID.replace('{id}', String(CART_ID));
        const response = await request.get(`${BASE_URL}${endpoint}`);
        expect(response.status(), 'Expected cart schema request to return status 200').toBe(200);

        const responseBody = await response.json();
        const schema = DataProvider.readJson('./api/schemas/cart_api_schema.json');
        const validate = ajv.compile(schema);
        const isValid = validate(responseBody);

        expect(isValid, `Cart schema validation failed: ${ajv.errorsText(validate.errors)}`).toBeTruthy();
    });
});
