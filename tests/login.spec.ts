import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { loginData } from '../test-data/login-data';

test('Login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(loginData.validUsername, loginData.validPassword);

    await expect(page).toHaveURL(/inventory\.html$/);
    await expect(page.locator('.title')).toHaveText('Products');
});

test('Login with invalid username', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(loginData.invalidUsername, loginData.validPassword);

    await expect(loginPage.errorMessage).toContainText(
        'Username and password do not match'
    );
});

test('Login with invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(loginData.validUsername, loginData.invalidPassword);

    await expect(loginPage.errorMessage).toContainText(
        'Username and password do not match'
    );
});