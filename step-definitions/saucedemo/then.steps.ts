import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

import { LoginPage } from '../../pages/login.page';
import { InventoryPage } from '../../pages/inventory.page';
import type { PlaywrightWorld } from '../../support/custom-world';
import {
    sites,
    sauceLoginData,
    type ProductSortKey
} from '../../config/runtime-config';

Then(
    'I should see the SauceDemo inventory page',
    async function (this: PlaywrightWorld) {
        const inventoryPage = new InventoryPage(this.page);

        const expectedUrl = new URL(
            sites.saucedemo.paths.inventory,
            sites.saucedemo.baseUrl
        ).toString();

        await expect(this.page).toHaveURL(expectedUrl);

        await expect(inventoryPage.pageTitle).toHaveText(
            sauceLoginData.expectedProductsTitle
        );
    }
);

Then(
    'I should see the SauceDemo login error',
    async function (this: PlaywrightWorld) {
        const loginPage = new LoginPage(this.page);

        await expect(loginPage.errorMessage).toContainText(
            sauceLoginData.expectedError
        );
    }
);

Then(
    'products should be sorted using the {string} option',
    async function (this: PlaywrightWorld, sortOption: string) {
        const inventoryPage = new InventoryPage(this.page);

        const validOptions: ProductSortKey[] = [
            'nameAscending',
            'priceLowToHigh'
        ];

        if (!validOptions.includes(sortOption as ProductSortKey)) {
            throw new Error(`Invalid sorting option: ${sortOption}`);
        }

        if (sortOption === 'nameAscending') {
            const actualNames = await inventoryPage.getProductNames();

            const expectedNames = [...actualNames].sort(
                (a, b) => a.localeCompare(b)
            );

            expect(actualNames).toEqual(expectedNames);
        }

        if (sortOption === 'priceLowToHigh') {
            const actualPrices = await inventoryPage.getProductPrices();

            const expectedPrices = [...actualPrices].sort(
                (a, b) => a - b
            );

            expect(actualPrices).toEqual(expectedPrices);
        }
    }
);