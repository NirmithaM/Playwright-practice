//Opening cart, viewing and removing products
import { type Locator, type Page } from '@playwright/test';

import { sauceSelectors } from '../config/runtime-config';

export class CartPage {
    private readonly shoppingCartLink: Locator;
    readonly cartBadge: Locator;
    readonly cartItems: Locator;

    private readonly cartItemNames: Locator;

    private readonly checkoutButton: Locator;

    constructor(private readonly page: Page) {
        this.shoppingCartLink = page.locator(
            sauceSelectors.cart.shoppingCartLink
        );

        this.cartBadge = page.locator(
            sauceSelectors.cart.badge
        );

        this.cartItems = page.locator(
            sauceSelectors.cart.itemRows
        );

        this.cartItemNames = page.locator(
            sauceSelectors.inventory.productNames
        );

        //checkout
        this.checkoutButton = page.locator(
            sauceSelectors.cart.checkoutButton
        );
    }

    async open(): Promise<void> {
        await this.shoppingCartLink.click();
    }

    async removeProduct(productName: string): Promise<void> {
        const cartItem = this.cartItems.filter({
            hasText: productName
        });

        await cartItem.getByRole('button', {
            name: sauceSelectors.cart.removeButtonName,
            exact: true
        }).click();
    }

    async getProductNames(): Promise<string[]> {
        return await this.cartItemNames.allTextContents();
    }
   
    //checkout
    async proceedToCheckout(): Promise<void> {
         await this.checkoutButton.click();
    }
}