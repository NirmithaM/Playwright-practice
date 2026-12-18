//This file provides typed access to all YAML configuration and test data. We won't repeat YAML paths or type declarations in every step-definition file.
import { readYamlFile } from '../utils/yaml-reader';

export interface SitesConfig {
    saucedemo: {
        baseUrl: string;
        paths: {
            inventory: string;
        };
    };
    heroku: {
        baseUrl: string;
        paths: {
            home: string;
            checkboxes: string;
            javascriptAlerts: string;
            dynamicLoading: string;
            dynamicControls: string;
            radioButtons: string;
        };
    };
    external: {
        exampleDomain: string;
    };
}

export interface Credentials {
    username: string;
    password: string;
}

export type LoginCredentialKey =
    | 'validLogin'
    | 'invalidUsername'
    | 'invalidPassword';

export interface SauceLoginData {
    validLogin: Credentials;
    invalidUsername: Credentials;
    invalidPassword: Credentials;
    expectedError: string;
    expectedProductsTitle: string;
}

//dropdown page
export type ProductSortKey = 
   | 'nameAscending' 
   | 'priceLowToHigh';
//cart page
export type CartProductKey = 'backpack' | 'bikeLight';
export type CartBadgeCountKey = 'oneProduct' | 'twoProducts';


export interface SauceProductData {
    sortOptions: Record<ProductSortKey, string>;

    productDetails: {
        backpack: {
            name: string;
            description: string;
            price: string;
        };
    };

    cartProducts: Record<CartProductKey, {
        name: string;
        price: string;
    }>;
    expectedCartBadgeCounts: Record<CartBadgeCountKey, string>;

    //Expected page headings and checkout test data
    checkout: {
        informationPageTitle: string;
        overviewPageTitle: string;

        customer: {
            firstName: string;
            lastName: string;
            postalCode: string;
        };

        emptyFirstNameError: string;

        overview: {
            paymentInformation: string;
            shippingInformation: string;
            itemSubtotal: string;
            tax: string;
            total: string;
        };
        confirmationHeader: string;
    };
}


export interface SauceDemoSelectors {
    login: {
        usernamePlaceholder: string;
        passwordPlaceholder: string;
        loginButtonName: string;
        errorMessage: string;
    };
    inventory: {
        pageTitle: string;
        sortDropdown: string;
        productNames: string;
        productPrices: string;
        //cart
        itemContainer: string;
        addToCartButtonName: string;
    };
    productDetails: {
        name: string;
        description: string;
        price: string;
        image: string;
        addToCartButtonName: string;
    };
    cart: {
        shoppingCartLink: string;
        badge: string;
        itemRows: string;
        removeButtonName: string;
        //checkout
        checkoutButton: string
    };
     
    //checkout
    //Selectors for the customer information page
    checkoutInformation: {
        pageTitle: string;
        firstName: string;
        lastName: string;
        postalCode: string;
        continueButton: string;
        errorMessage: string;
    };
    //Selectors for the order overview page
    checkoutOverview: {
        pageTitle: string;
        itemRows: string;
        itemNames: string;
        itemPrices: string;  
        paymentShippingValues: string;
        itemSubtotal: string;
        tax: string;
        total: string;
        finishButton: string;
    };
    checkoutComplete: {
        confirmationHeader: string;
        backHomeButton: string;
    };

}




//heroku
export interface HerokuSelectors {
    checkboxes: string;

    javascriptAlerts: {
        alertButtonName: string;
        confirmButtonName: string;
        promptButtonName: string;
        result: string;
    };
    dynamicLoading: {
        startButtonName: string;
        finishText: string;
    };
    dynamicControls: {
        checkbox: string;
        checkboxActionButton: string;
        checkboxMessage: string;
        input: string;
        inputActionButton: string;
        inputMessage: string;
    };
    radioButtons: {
        colors: Record<RadioColorKey, string>;
        sports: Record<RadioSportKey | 'hockey', string>;
        result: string;
};

}

export interface HerokuTestData {
    checkboxes: {
        firstIndex: number;
        secondIndex: number;
    };
    browserNavigation: {
        exampleDomainTitle: string;
        herokuHomeTitle: string;
    };
    javascriptAlerts: {
        alert: {
            type: string;
            message: string;
            result: string;
        };
        confirm: {
            type: string;
            message: string;
            acceptResult: string;
            dismissResult: string;
        };
        prompt: {
            type: string;
            message: string;
            inputText: string;
            result: string;
        };
    };
    dynamicLoading: {
        expectedText: string;
        assertionTimeout: number;
    };

    dynamicControls: {
        checkbox: {
            removedMessage: string;
            addedMessage: string;
            buttonAfterRemoveText: string;
            buttonAfterAddText: string;
        };
        input: {
            enabledMessage: string;
            disabledMessage: string;
            buttonAfterEnableText: string;
            buttonAfterDisableText: string;
            value: string;
        };
        assertionTimeout: number;
    };
    radioButtons: {
        initialColor: RadioColorKey;
        expectedColorResult: string;
        expectedSportResult: string;
    };

}

export type RadioColorKey = 'red' | 'blue' | 'green';
export type RadioSportKey = 'football' | 'tennis';


export type DialogKey = keyof HerokuTestData['javascriptAlerts'];
export type DialogAction = 'accept' | 'dismiss';

export const sites = readYamlFile<SitesConfig>('config/sites.yaml');

export const sauceLoginData =
    readYamlFile<SauceLoginData>('test-data/saucedemo/login-data.yaml');

export const sauceProductData =
    readYamlFile<SauceProductData>('test-data/saucedemo/product-data.yaml');

export const sauceSelectors =
    readYamlFile<SauceDemoSelectors>('test-data/saucedemo/selectors.yaml');

export const herokuSelectors =
    readYamlFile<HerokuSelectors>('test-data/heroku/selectors.yaml');

export const herokuTestData =
    readYamlFile<HerokuTestData>('test-data/heroku/test-data.yaml');