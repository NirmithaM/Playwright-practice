import { type Locator, type Page } from '@playwright/test';
import {sauceSelectors, sauceProductData, type ProductSortKey } from '../config/runtime-config';

export class InventoryPage {
    private readonly sortDropdown: Locator;
    private readonly productNames: Locator;
    private readonly productPrices: Locator;

    readonly pageTitle: Locator;

    constructor(private readonly page: Page) {
        this.sortDropdown = page.locator(
            sauceSelectors.inventory.sortDropdown
        );

        this.productNames = page.locator(
            sauceSelectors.inventory.productNames
        );

        this.productPrices = page.locator(
            sauceSelectors.inventory.productPrices
        );

        this.pageTitle = page.locator(
            sauceSelectors.inventory.pageTitle
        );
    }

    async sortProducts(option: ProductSortKey): Promise<void> {
        await this.sortDropdown.selectOption(
            sauceProductData.sortOptions[option]
        );
    }

    async getProductNames(): Promise<string[]> {
        return await this.productNames.allTextContents();
    }

    async getProductPrices(): Promise<number[]> {
        const priceTexts = await this.productPrices.allTextContents();

        return priceTexts.map(price =>
            Number(price.replace('$', ''))
        );
    }
}