//Product listing, sorting and adding products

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
    //open product details page for a specific product
    async openProductDetails(productName: string): Promise<void> {
        const product = this.productNames.filter({
            hasText: productName
        });

        await product.waitFor({
           state: 'visible',
           timeout: 10000
        });

        await product.click({
           timeout: 10000
        }); 
    }

    // shoping cart page
    async addProductToCart(productName: string): Promise<void> {
        const productCard = this.page
           .locator(sauceSelectors.inventory.itemContainer)
           .filter({ hasText: productName });
 
         await productCard.getByRole('button', {
            name: sauceSelectors.inventory.addToCartButtonName,
            exact: true
        }).click();
    }


}