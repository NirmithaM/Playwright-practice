import { When } from '@cucumber/cucumber';

import { LoginPage } from '../../pages/login.page';
import { InventoryPage } from '../../pages/inventory.page';
import type { PlaywrightWorld } from '../../support/custom-world';
import {
    sauceLoginData,
    type LoginCredentialKey,
    type ProductSortKey
} from '../../config/runtime-config';

//SauceDemo login page
When(
    'I log in using {string} credentials',
    async function (this: PlaywrightWorld, credentialName: string) {
        const validKeys: LoginCredentialKey[] = [
            'validLogin',
            'invalidUsername',
            'invalidPassword'
        ];

        if (!validKeys.includes(credentialName as LoginCredentialKey)) {
            throw new Error(`Invalid credential key: ${credentialName}`);
        }

        const credentials =
            sauceLoginData[credentialName as LoginCredentialKey];

        const loginPage = new LoginPage(this.page);

        await loginPage.login(
            credentials.username,
            credentials.password
        );
    }
);

//SauceDemo Dropdown page
When(
    'I sort products using the {string} option',
    async function (this: PlaywrightWorld, sortOption: string) {
        const validOptions: ProductSortKey[] = [
            'nameAscending',
            'priceLowToHigh'
        ];

        if (!validOptions.includes(sortOption as ProductSortKey)) {
            throw new Error(`Invalid sorting option: ${sortOption}`);
        }

        const inventoryPage = new InventoryPage(this.page);

        await inventoryPage.sortProducts(
            sortOption as ProductSortKey
        );
    }
);