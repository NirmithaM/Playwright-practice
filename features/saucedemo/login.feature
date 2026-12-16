@saucedemo
Feature: SauceDemo Login
  
  Background:
    Given I am on the SauceDemo login page

  Scenario: Login with valid credentials
    When I log in using "validLogin" credentials
    Then I should see the SauceDemo inventory page

  Scenario: Login with an invalid username
    When I log in using "invalidUsername" credentials
    Then I should see the SauceDemo login error

  Scenario: Login with an invalid password
    When I log in using "invalidPassword" credentials
    Then I should see the SauceDemo login error