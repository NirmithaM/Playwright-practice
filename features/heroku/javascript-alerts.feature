@heroku
Feature: JavaScript Alerts

  Background: 
    Given I am on the Heroku JavaScript alerts page

  Scenario: Accept JavaScript alert
    When I accept the JavaScript alert
    Then the JavaScript dialog details and result should match the YAML data

  Scenario: Accept JavaScript confirmation
    When I accept the JavaScript confirmation
    Then the JavaScript dialog details and result should match the YAML data

  Scenario: Dismiss JavaScript confirmation
    When I dismiss the JavaScript confirmation
    Then the JavaScript dialog details and result should match the YAML data

  Scenario: Submit JavaScript prompt
    When I submit the JavaScript prompt
    Then the JavaScript dialog details and result should match the YAML data