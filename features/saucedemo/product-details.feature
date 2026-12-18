@saucedemo
Feature: SauceDemo Product Details

    Background:
        Given I am logged in to SauceDemo

    Scenario: View Sauce Labs Backpack product details
        When I open the "Sauce Labs Backpack" product details
        Then I should see the configured product details