//It contains methods to enter the customer's details and continue to the next checkout stage.

import { type Locator, type Page } from '@playwright/test';

import { sauceSelectors } from '../config/runtime-config';

export class CheckoutInformationPage {
    readonly pageTitle: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly errorMessage: Locator;

    private readonly continueButton: Locator;

    constructor(private readonly page: Page) {
        this.pageTitle = page.locator(
            sauceSelectors.checkoutInformation.pageTitle
        );

        this.firstNameInput = page.locator(
            sauceSelectors.checkoutInformation.firstName
        );

        this.lastNameInput = page.locator(
            sauceSelectors.checkoutInformation.lastName
        );

        this.postalCodeInput = page.locator(
            sauceSelectors.checkoutInformation.postalCode
        );

        this.continueButton = page.locator(
            sauceSelectors.checkoutInformation.continueButton
        );

        this.errorMessage = page.locator(
            sauceSelectors.checkoutInformation.errorMessage
        );
    }

    async enterCustomerInformation(
        firstName: string,
        lastName: string,
        postalCode: string
    ): Promise<void> {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }

    async continue(): Promise<void> {
        await this.continueButton.click();
    }
}