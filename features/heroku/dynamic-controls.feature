@heroku
Feature: Dynamic Controls

  Background:
    Given I am on the Heroku Dynamic Controls page

  Scenario: Remove and add checkbox dynamically
    When I remove the dynamic checkbox
    Then the checkbox should be removed with the expected message

    When I add the dynamic checkbox back
    Then the checkbox should be restored with the expected message

  Scenario: Enable, enter text, and disable input field
    When I enable the dynamic input field
    Then the dynamic input field should be enabled with the expected message

    When I enter the configured text into the dynamic input field
    Then the dynamic input field should contain the configured text

    When I disable the dynamic input field
    Then the dynamic input field should be disabled with the expected message