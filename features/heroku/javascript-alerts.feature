@heroku
Feature: JavaScript Alerts

  Scenario: Accept JavaScript alert
    Given I am on the Heroku JavaScript alerts page
    When I accept the JavaScript alert
    Then the JavaScript dialog details and result should match the YAML data

  Scenario: Accept JavaScript confirmation
    Given I am on the Heroku JavaScript alerts page
    When I accept the JavaScript confirmation
    Then the JavaScript dialog details and result should match the YAML data

  Scenario: Dismiss JavaScript confirmation
    Given I am on the Heroku JavaScript alerts page
    When I dismiss the JavaScript confirmation
    Then the JavaScript dialog details and result should match the YAML data

  Scenario: Submit JavaScript prompt
    Given I am on the Heroku JavaScript alerts page
    When I submit the JavaScript prompt
    Then the JavaScript dialog details and result should match the YAML data