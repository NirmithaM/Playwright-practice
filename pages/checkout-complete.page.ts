//This Page Object handles the final order confirmation screen.
import { type Locator, type Page } from '@playwright/test';

import { sauceSelectors } from '../config/runtime-config';

export class CheckoutCompletePage {
    readonly confirmationHeader: Locator;
    readonly backHomeButton: Locator;

    constructor(private readonly page: Page) {
        this.confirmationHeader = page.locator(
            sauceSelectors.checkoutComplete.confirmationHeader
        );

        this.backHomeButton = page.locator(
            sauceSelectors.checkoutComplete.backHomeButton
        );
    }
}