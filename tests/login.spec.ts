import { test, expect } from '@playwright/test';
import { loginData } from '../test-data/login-data';

test('Verify successful login', async ({ page }) => {

    await page.goto('/');

    await page.getByPlaceholder('Username').fill(loginData.validUsername);

    await page.getByPlaceholder('Password').fill(loginData.validPassword);

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory.html/);

    await expect(page.locator('.title')).toHaveText('Products');
});




test('Verify login with invalid username', async ({ page }) => {

    await page.goto('/');

    await page.getByPlaceholder('Username').fill(loginData.invalidUsername);

    await page.getByPlaceholder('Password').fill(loginData.validPassword);

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Username and password do not match');
});


test('Verify login with invalid password', async ({ page }) => {

    await page.goto('/');

    await page.getByPlaceholder('Username').fill(loginData.validUsername);

    await page.getByPlaceholder('Password').fill(loginData.invalidPassword);

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.locator('[data-test="error"]'))
        .toContainText('Username and password do not match');
});
