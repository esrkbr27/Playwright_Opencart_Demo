import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

const envConfig = dotenv.config().parsed || {};

test.describe('FakeStore Auth API Tests', () => {
    const BASE_URL = envConfig.API_BASE_URL || process.env.API_BASE_URL || Routes.BASE_URL;
    const USERNAME = envConfig.USERNAME || 'mor_2314';
    const PASSWORD = envConfig.PASSWORD || '83r5^_';

    test('POST - Successful Login @master @sanity @regression @api', async ({ request }) => {
        await test.step('1) Send POST login request with valid credentials', async () => {
            const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
                data: {
                    username: USERNAME,
                    password: PASSWORD
                }
            });

            const status = response.status();
            const bodyText = await response.text();
            expect(status, `Expected successful login to return status 201, got ${status}. Body: ${bodyText}`).toBe(201);
            const responseBody = JSON.parse(bodyText);
            expect(responseBody, 'Response body should contain a token field').toHaveProperty('token');
            expect(typeof responseBody.token, 'Token should be a string').toBe('string');
            expect(responseBody.token.trim().length, 'Token should not be empty').toBeGreaterThan(0);
        });
    });

    test('POST - Invalid Login @master @regression @api', async ({ request }) => {
        const invalidPayload = RandomDataUtil.generateInvalidLoginPayload();

        await test.step('1) Send POST login request with invalid credentials', async () => {
            const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
                data: invalidPayload
            });

            expect(response.status(), 'Expected invalid login to return status 401').toBe(401);

            const responseText = await response.text();
            let responseBody: unknown;
            try {
                responseBody = JSON.parse(responseText);
            } catch {
                responseBody = responseText;
            }

            const errorMessage = typeof responseBody === 'string'
                ? responseBody
                : (responseBody as { message?: string; error?: string }).message
                    || (responseBody as { message?: string; error?: string }).error
                    || JSON.stringify(responseBody);

            expect(errorMessage, 'Expected authentication error message for invalid login').toBe('username or password is incorrect');
        });
    });
});
