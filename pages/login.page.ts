//POM is a design pattern in which we keep 'each page's locators and actions in a separate class'.import { type Locator, type Page } from '@playwright/test';

import { type Locator, type Page } from '@playwright/test';
import { sites, sauceSelectors } from '../config/runtime-config';

export class LoginPage {
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(private readonly page: Page) {
        this.usernameInput = page.getByPlaceholder(
            sauceSelectors.login.usernamePlaceholder
        );

        this.passwordInput = page.getByPlaceholder(
            sauceSelectors.login.passwordPlaceholder
        );

        this.loginButton = page.getByRole('button', {
            name: sauceSelectors.login.loginButtonName
        });

        this.errorMessage = page.locator(
            sauceSelectors.login.errorMessage
        );
    }

    async open(): Promise<void> {
        await this.page.goto(sites.saucedemo.baseUrl);
    }


    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}