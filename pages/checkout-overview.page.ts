import { type Locator, type Page } from '@playwright/test';

import { sauceSelectors } from '../config/runtime-config';

export class CheckoutOverviewPage {
    readonly pageTitle: Locator;
    readonly itemRows: Locator;
    readonly paymentInformation: Locator;
    readonly shippingInformation: Locator;
    readonly itemSubtotal: Locator;
    readonly tax: Locator;
    readonly total: Locator;

    private readonly itemNames: Locator;
    private readonly itemPrices: Locator;
    private readonly finishButton: Locator;

    constructor(private readonly page: Page) {
        this.pageTitle = page.locator(
            sauceSelectors.checkoutOverview.pageTitle
        );

        this.itemRows = page.locator(
            sauceSelectors.checkoutOverview.itemRows
        );

        this.itemNames = page.locator(
            sauceSelectors.checkoutOverview.itemNames
        );

        this.itemPrices = page.locator(
            sauceSelectors.checkoutOverview.itemPrices
        );

        const summaryValues = page.locator(
            sauceSelectors.checkoutOverview.paymentShippingValues
        );

        this.paymentInformation = summaryValues.nth(0);
        this.shippingInformation = summaryValues.nth(1);

        this.itemSubtotal = page.locator(
            sauceSelectors.checkoutOverview.itemSubtotal
        );

        this.tax = page.locator(
            sauceSelectors.checkoutOverview.tax
        );

        this.total = page.locator(
            sauceSelectors.checkoutOverview.total
        );

        this.finishButton = page.locator(
            sauceSelectors.checkoutOverview.finishButton
        );
    }

    //allTextContents() retrieves all displayed product names and prices so we can compare them against YAML test data.
    async getProductNames(): Promise<string[]> {
        return await this.itemNames.allTextContents();
    }

    async getProductPrices(): Promise<string[]> {
        return await this.itemPrices.allTextContents();
    }

    async finish(): Promise<void> {
        await this.finishButton.click();
    }
}