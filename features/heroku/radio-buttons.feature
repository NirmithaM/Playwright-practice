@heroku
Feature: Heroku Radio Buttons

  Background:
    Given I am on the Heroku Radio Buttons page

  Scenario: Select a different color and verify the previous selection is cleared
    When I select the "green" color
    Then the "green" color should be selected and the default color should be deselected

  Scenario: Select a sport and verify the unavailable option is disabled
    When I select the "football" sport
    Then the "football" sport should be selected and Hockey should be disabled