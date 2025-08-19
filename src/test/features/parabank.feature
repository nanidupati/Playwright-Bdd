Feature: Parabank E2E Flow

  Scenario: Validate full Parabank user flow
    Given I open the Parabank application
    Given I register with valid details
    And I enter username "playwright" and password "playwright"
    And I open a new account
    And I transfer funds to the new account
    And I check the Accounts Overview
    When I check Account Activity
