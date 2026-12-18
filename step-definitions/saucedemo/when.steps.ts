import { When } from '@cucumber/cucumber';

import { LoginPage } from '../../pages/login.page';
import { InventoryPage } from '../../pages/inventory.page';
import type { PlaywrightWorld } from '../../support/custom-world';
import {
    sauceLoginData,
    type LoginCredentialKey,
    type ProductSortKey,
    sauceProductData,
    type CartProductKey
} from '../../config/runtime-config';
import { CartPage } from '../../pages/cart.page';
import { CheckoutInformationPage } from '../../pages/checkout-information.page';
import { CheckoutOverviewPage } from '../../pages/checkout-overview.page';


//SauceDemo login page
When('I log in using {string} credentials',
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
When('I sort products using the {string} option',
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

//Product details page
When('I open the {string} product details',
    async function (this: PlaywrightWorld, productName: string) {
        const inventoryPage = new InventoryPage(this.page);

        await inventoryPage.openProductDetails(productName);
    }
);


// Shopping cart operations
When('I add the {string} product to the cart',
    async function (this: PlaywrightWorld, productKey: string) {

        const validProducts: CartProductKey[] = [
            'backpack',
            'bikeLight'
        ];
        if (!validProducts.includes(productKey as CartProductKey)) {
            throw new Error(`Invalid product key: ${productKey}`);
        }
        const productName =
            sauceProductData.cartProducts[
                productKey as CartProductKey
            ].name;
        const inventoryPage = new InventoryPage(this.page);
        await inventoryPage.addProductToCart(productName);
    }
);

When('I open the shopping cart',
    async function (this: PlaywrightWorld) {
        const cartPage = new CartPage(this.page);
        await cartPage.open();
    }
);

When('I remove the {string} product from the cart',
    async function (this: PlaywrightWorld, productKey: string) {

        const validProducts: CartProductKey[] = [
            'backpack',
            'bikeLight'
        ];
        if (!validProducts.includes(productKey as CartProductKey)) {
            throw new Error(`Invalid product key: ${productKey}`);
        }
        const productName =
            sauceProductData.cartProducts[
                productKey as CartProductKey
            ].name;

        const cartPage = new CartPage(this.page);
        await cartPage.removeProduct(productName);
    }
);


// Checkout operations
When('I proceed to checkout',
    async function (this: PlaywrightWorld) {
        const cartPage = new CartPage(this.page);
        await cartPage.proceedToCheckout();
    }
);

When('I continue without entering checkout information',
    async function (this: PlaywrightWorld) {
        const checkoutPage = new CheckoutInformationPage(this.page);
        await checkoutPage.continue();
    }
);

When('I enter the configured checkout information',
    async function (this: PlaywrightWorld) {
        const checkoutPage = new CheckoutInformationPage(this.page);

        const customer = sauceProductData.checkout.customer;

        await checkoutPage.enterCustomerInformation(
            customer.firstName,
            customer.lastName,
            customer.postalCode
        );
    }
);

When('I continue to the checkout overview',
    async function (this: PlaywrightWorld) {
        const checkoutPage = new CheckoutInformationPage(this.page);
        await checkoutPage.continue();
    }
);

When('I finish checkout',
    async function (this: PlaywrightWorld) {
        const checkoutPage = new CheckoutOverviewPage(this.page);
        await checkoutPage.finish();
    }
);