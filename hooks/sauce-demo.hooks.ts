import { expect, type Page } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { loginData } from '../test-data/login-data';

export async function loginBeforeEach(
    { page }: { page: Page }
): Promise<void> {

    const loginPage = new LoginPage(page);

    await loginPage.open();

    await loginPage.login(
        loginData.validUsername,
        loginData.validPassword
    );

    await expect(page).toHaveURL(/inventory\.html$/);
}