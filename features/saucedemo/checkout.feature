@saucedemo
Feature: SauceDemo Checkout Process

    Background:
        Given I am logged in to SauceDemo

    Scenario: Validate required checkout information
        When I add the "backpack" product to the cart
        And I open the shopping cart
        And I proceed to checkout
        And I continue without entering checkout information
        Then I should see the required first name validation error

    Scenario: Complete checkout successfully
        When I add the "backpack" product to the cart
        And I add the "bikeLight" product to the cart
        And I open the shopping cart
        And I proceed to checkout
        And I enter the configured checkout information
        And I continue to the checkout overview
        Then I should see the configured checkout overview
        When I finish checkout
        Then I should see the order confirmation