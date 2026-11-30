import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { RandomDataUtil } from '../../utils/dataGenerator';

dotenv.config();

test.describe('FakeStore Users API Tests', () => {
    const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
    const USER_ID = Number(process.env.USER_ID || 1);
    const LIMIT = Number(process.env.LIMIT || 5);

    test('GET - All Users @master @sanity @regression @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);
        expect(response.status(), 'Expected GET all users to return status 200').toBe(200);

        const users = await response.json();
        expect(Array.isArray(users), 'Users response should be an array').toBeTruthy();
        expect(users.length, 'Users array should not be empty').toBeGreaterThan(0);
    });

    test('GET - User by ID @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_USER_BY_ID.replace('{id}', String(USER_ID));
        const response = await request.get(`${BASE_URL}${endpoint}`);
        expect(response.status(), 'Expected GET user by ID to return status 200').toBe(200);

        const user = await response.json();
        expect(user.id, 'Returned user ID should match requested ID').toBe(USER_ID);
        expect(typeof user.email, 'User email should be a string').toBe('string');
        expect(typeof user.username, 'User username should be a string').toBe('string');
    });

    test('GET - Users with Limit @master @regression @api', async ({ request }) => {
        const endpoint = Routes.GET_USERS_WITH_LIMIT.replace('{limit}', String(LIMIT));
        const response = await request.get(`${BASE_URL}${endpoint}`);
        expect(response.status(), 'Expected GET users with limit to return status 200').toBe(200);

        const users = await response.json();
        expect(Array.isArray(users), 'Limited users response should be an array').toBeTruthy();
        expect(users.length, 'Limited users count should match requested limit').toBe(LIMIT);
    });

    test('GET - Sort Users Ascending and Descending @master @regression @api', async ({ request }) => {
        const ascEndpoint = Routes.GET_USERS_SORTED.replace('{order}', 'asc');
        const ascResponse = await request.get(`${BASE_URL}${ascEndpoint}`);
        expect(ascResponse.status(), 'Expected ascending user sort to return status 200').toBe(200);
        const ascUsers = await ascResponse.json();
        const ascIds = ascUsers.map((u: any) => u.id);
        const ascSorted = [...ascIds].sort((a: number, b: number) => a - b);
        expect(ascIds, 'User IDs should be in ascending order').toEqual(ascSorted);

        const descEndpoint = Routes.GET_USERS_SORTED.replace('{order}', 'desc');
        const descResponse = await request.get(`${BASE_URL}${descEndpoint}`);
        expect(descResponse.status(), 'Expected descending user sort to return status 200').toBe(200);
        const descUsers = await descResponse.json();
        const descIds = descUsers.map((u: any) => u.id);
        const descSorted = [...descIds].sort((a: number, b: number) => b - a);
        expect(descIds, 'User IDs should be in descending order').toEqual(descSorted);
    });

    test('POST - Create User @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUserPayload();
        const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: payload });
        expect(response.status(), 'Expected user creation to return status 201').toBe(201);

        const createdUser = await response.json();
        expect(createdUser.id, 'Created user should return an id').toBeTruthy();
        if (createdUser.email !== undefined) {
            expect(createdUser.email, 'Created user email should match payload when returned').toBe(payload.email);
        }
        if (createdUser.username !== undefined) {
            expect(createdUser.username, 'Created user username should match payload when returned').toBe(payload.username);
        }
    });

    test('PUT - Update User @master @regression @api', async ({ request }) => {
        const payload = RandomDataUtil.generateUserUpdatePayload();
        const endpoint = Routes.UPDATE_USER.replace('{id}', String(USER_ID));
        const response = await request.put(`${BASE_URL}${endpoint}`, { data: payload });
        expect(response.status(), 'Expected user update to return status 200').toBe(200);

        const updatedUser = await response.json();
        expect(updatedUser, 'Updated user response should be an object').toBeTruthy();
        if (updatedUser.email !== undefined) {
            expect(updatedUser.email, 'Updated user email should match payload when returned').toBe(payload.email);
        }
        if (updatedUser.username !== undefined) {
            expect(updatedUser.username, 'Updated user username should match payload when returned').toBe(payload.username);
        }
    });

    test('DELETE - Delete User @master @regression @api', async ({ request }) => {
        const endpoint = Routes.DELETE_USER.replace('{id}', String(USER_ID));
        const response = await request.delete(`${BASE_URL}${endpoint}`);
        expect(response.status(), 'Expected user deletion to return status 200').toBe(200);

        const responseBody = await response.json();
        expect(responseBody, 'Delete user response should not be null').toBeTruthy();
        if (responseBody.id !== undefined) {
            expect(responseBody.id, 'Deleted user ID should match requested ID when returned').toBe(USER_ID);
        }
    });
});
