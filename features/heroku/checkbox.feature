@heroku
Feature: Checkbox Testing

  Scenario: Select the first checkbox and clear the second
    Given I am on the Heroku checkbox page
    When I select the first checkbox and clear the second checkbox
    Then the first checkbox should be checked and the second should be unchecked