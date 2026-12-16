@saucedemo
Feature: SauceDemo Product Sorting

  Background:
    Given I am logged in to SauceDemo

  Scenario: Sort products by name A to Z
    When I sort products using the "nameAscending" option
    Then products should be sorted using the "nameAscending" option

  Scenario: Sort products by price low to high
    When I sort products using the "priceLowToHigh" option
    Then products should be sorted using the "priceLowToHigh" option