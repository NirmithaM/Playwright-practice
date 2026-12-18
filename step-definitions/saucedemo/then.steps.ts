import { Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

import { LoginPage } from '../../pages/login.page';
import { InventoryPage } from '../../pages/inventory.page';
import type { PlaywrightWorld } from '../../support/custom-world';
import {
    sites,
    sauceLoginData,
    type ProductSortKey,
    sauceProductData,
    type CartBadgeCountKey,
    type CartProductKey
} from '../../config/runtime-config';
import { ProductDetailsPage } from '../../pages/product-details.page';
import { CartPage } from '../../pages/cart.page';

import { CheckoutInformationPage } from '../../pages/checkout-information.page';
import { CheckoutOverviewPage } from '../../pages/checkout-overview.page';
import { CheckoutCompletePage } from '../../pages/checkout-complete.page';


//SauceDemo inventory page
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
//login error
Then(
    'I should see the SauceDemo login error',
    async function (this: PlaywrightWorld) {
        const loginPage = new LoginPage(this.page);

        await expect(loginPage.errorMessage).toContainText(
            sauceLoginData.expectedError
        );
    }
);


//droopdown page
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


//product details page
Then(
    'I should see the configured product details',
    async function (this: PlaywrightWorld) {

        const productDetailsPage = new ProductDetailsPage(this.page);

        const expectedProduct = sauceProductData.productDetails.backpack;

        // Verify product details page URL
        await expect(this.page).toHaveURL(
            /\/inventory-item\.html\?id=\d+$/
        );

        // Verify product name
        await expect(productDetailsPage.productName).toHaveText(
            expectedProduct.name
        );

        // Verify product description
        await expect(productDetailsPage.productDescription).toHaveText(
            expectedProduct.description
        );

        // Verify product price
        await expect(productDetailsPage.productPrice).toHaveText(
            expectedProduct.price
        );

        // Verify product image
        await expect(productDetailsPage.productImage).toBeVisible();

        // Verify Add to cart button
        await expect(productDetailsPage.addToCartButton).toBeVisible();
    }
);



// Shopping cart validations
Then('the cart badge should show the configured count for {string}',
    async function (this: PlaywrightWorld, countKey: string) {

        const validCountKeys: CartBadgeCountKey[] = [
            'oneProduct',
            'twoProducts'
        ];

        if (!validCountKeys.includes(countKey as CartBadgeCountKey)) {
            throw new Error(`Invalid cart count key: ${countKey}`);
        }

        const expectedCount =
            sauceProductData.expectedCartBadgeCounts[
                countKey as CartBadgeCountKey
            ];

        const cartPage = new CartPage(this.page);
        await expect(cartPage.cartBadge).toHaveText(expectedCount);
    }
);

Then('the cart should contain the configured products',
    async function (this: PlaywrightWorld) {

        const cartPage = new CartPage(this.page);

        const expectedProductNames = Object.values(
            sauceProductData.cartProducts
        ).map(product => product.name);

        await expect(cartPage.cartItems).toHaveCount(
            expectedProductNames.length
        );

        expect(await cartPage.getProductNames()).toEqual(
            expectedProductNames
        );
    }
);

Then('the cart should contain only the {string} product',
    async function (this: PlaywrightWorld, productKey: string) {

        const validProducts: CartProductKey[] = [
            'backpack',
            'bikeLight'
        ];

        if (!validProducts.includes(productKey as CartProductKey)) {
            throw new Error(`Invalid product key: ${productKey}`);
        }

        const expectedProduct =
            sauceProductData.cartProducts[
                productKey as CartProductKey
            ].name;

        const cartPage = new CartPage(this.page);

        await expect(cartPage.cartItems).toHaveCount(1);

        expect(await cartPage.getProductNames()).toEqual([
            expectedProduct
        ]);
    }
);



// Checkout validations
Then('I should see the required first name validation error',
    async function (this: PlaywrightWorld) {
        const checkoutPage = new CheckoutInformationPage(this.page);

        await expect(checkoutPage.errorMessage).toHaveText(
            sauceProductData.checkout.emptyFirstNameError
        );

        await expect(checkoutPage.pageTitle).toHaveText(
            sauceProductData.checkout.informationPageTitle
        );

        await expect(this.page).toHaveURL(/checkout-step-one\.html$/);
    }
);

Then('I should see the configured checkout overview',
    async function (this: PlaywrightWorld) {
        const checkoutPage = new CheckoutOverviewPage(this.page);

        const checkoutData = sauceProductData.checkout;
        const products = sauceProductData.cartProducts;

        // Verify overview page
        await expect(checkoutPage.pageTitle).toHaveText(
            checkoutData.overviewPageTitle
        );

        await expect(this.page).toHaveURL(/checkout-step-two\.html$/);

        // Verify number of products
        await expect(checkoutPage.itemRows).toHaveCount(2);

        // Verify product names
        expect(await checkoutPage.getProductNames()).toEqual([
            products.backpack.name,
            products.bikeLight.name
        ]);

        // Verify individual product prices
        expect(await checkoutPage.getProductPrices()).toEqual([
            products.backpack.price,
            products.bikeLight.price
        ]);

        // Verify payment and shipping information
        await expect(checkoutPage.paymentInformation).toHaveText(
            checkoutData.overview.paymentInformation
        );

        await expect(checkoutPage.shippingInformation).toHaveText(
            checkoutData.overview.shippingInformation
        );

        // Verify subtotal, tax and final total
        await expect(checkoutPage.itemSubtotal).toHaveText(
            checkoutData.overview.itemSubtotal
        );

        await expect(checkoutPage.tax).toHaveText(
            checkoutData.overview.tax
        );

        await expect(checkoutPage.total).toHaveText(
            checkoutData.overview.total
        );
    }
);

Then('I should see the order confirmation',
    async function (this: PlaywrightWorld) {
        const checkoutPage = new CheckoutCompletePage(this.page);

        await expect(this.page).toHaveURL(/checkout-complete\.html$/);

        await expect(checkoutPage.confirmationHeader).toHaveText(
            sauceProductData.checkout.confirmationHeader
        );

        await expect(checkoutPage.backHomeButton).toBeVisible();
    }
);