@saucedemo
Feature: SauceDemo Shopping Cart

    Background:
        Given I am logged in to SauceDemo

    Scenario: Add multiple products and verify cart contents
        When I add the "backpack" product to the cart
        And I add the "bikeLight" product to the cart
        And I open the shopping cart
        Then the cart badge should show the configured count for "twoProducts"
        And the cart should contain the configured products

    Scenario: Remove a product and verify updated cart
        When I add the "backpack" product to the cart
        And I add the "bikeLight" product to the cart
        And I open the shopping cart
        And I remove the "bikeLight" product from the cart
        Then the cart badge should show the configured count for "oneProduct"
        And the cart should contain only the "backpack" product