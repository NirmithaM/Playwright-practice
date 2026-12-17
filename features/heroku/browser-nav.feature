@heroku
Feature: Browser Navigation

  Scenario: Navigate back, forward and reload pages
    Given I open the Example Domain page

    When I navigate to the Heroku homepage
    Then the Heroku homepage should be displayed

    When I go back in browser history
    Then the Example Domain page should be displayed

    When I go forward in browser history
    Then the Heroku homepage should be displayed
    
    When I reload the current page
    Then the Heroku homepage should be displayed