Feature: Login functionality

  Scenario Outline: Login with valid and invalid credentials
    Given I navigate to the login page
    When I login using row <rowNumber> from Excel
    Then I should see login result based on type

    Examples:
      | rowNumber |
      | 0         |
      | 1         |
      | 2         |
      | 3         |