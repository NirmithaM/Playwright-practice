@heroku
Feature: Dynamic Loading

  Scenario Outline: Verify dynamically loaded text
  
    Given I open dynamic loading example <example>
    When I click the Start button
    Then the dynamic loading message should be displayed

    Examples:
      | example |
      | 1       |
      | 2       |