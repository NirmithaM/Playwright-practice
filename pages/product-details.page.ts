//Individual product information

import { type Locator, type Page } from '@playwright/test';

import { sauceSelectors } from '../config/runtime-config';

export class ProductDetailsPage {
    readonly productName: Locator;
    readonly productDescription: Locator;
    readonly productPrice: Locator;
    readonly productImage: Locator;
    readonly addToCartButton: Locator;

    constructor(private readonly page: Page) {
        this.productName = page.locator(
            sauceSelectors.productDetails.name
        );

        this.productDescription = page.locator(
            sauceSelectors.productDetails.description
        );

        this.productPrice = page.locator(
            sauceSelectors.productDetails.price
        );

        this.productImage = page.locator(
            sauceSelectors.productDetails.image
        );

        this.addToCartButton = page.getByRole('button', {
            name: sauceSelectors.productDetails.addToCartButtonName
        });
    }
}