import { Given } from '@cucumber/cucumber';
import { LoginPage } from '../../pages/login.page';
import type { PlaywrightWorld } from '../../support/custom-world';
import { sauceLoginData } from '../../config/runtime-config';

//SauceDemo login page
Given(
    'I am on the SauceDemo login page',
    async function (this: PlaywrightWorld) {
        const loginPage = new LoginPage(this.page);
        await loginPage.open();
    }
);

//SauceDemo Dropdown page
Given(
    'I am logged in to SauceDemo',
    async function (this: PlaywrightWorld) {
        const loginPage = new LoginPage(this.page);
        await loginPage.open();
        await loginPage.login(
            sauceLoginData.validLogin.username,
            sauceLoginData.validLogin.password
        );
    }
);
