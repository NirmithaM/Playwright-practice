import { expect, type Page } from '@playwright/test';
import { loginData } from '../test-data/login-data';

export async function login(page: Page): Promise<void> {
    await page.goto('/');

    await page.getByPlaceholder('Username').fill(loginData.validUsername);
    await page.getByPlaceholder('Password').fill(loginData.validPassword);

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/inventory\.html$/);
}