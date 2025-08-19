# Feature: Altoro Mutual login and post-login validations

#   Scenario: Validate top navigation tabs
#     When I open url
#     Then I should see the My Account tab
#     And I should see the Personal tab
#     And I should see the Small Business tab
#     And I should see the Inside Altoro Mutual tab

#   Scenario: Validate left-side account links
#     Then I should see the View Account Summary link
#     And I should see the View Recent Transactions link
#     And I should see the Transfer Funds link
#     And I should see the Search News Articles link

#   Scenario: Select an account and click Go
#     When I select an account from the dropdown
#     And I click the Go button
#     Then I should see the Account History page



Feature: Altoro Mutual login and post-login validations


  Scenario: Validate top navigation tabs
    When I open the url
    Then I should see the My Account tab
    And I should see the Personal tab
    And I should see the Small Business tab
    And I should see the Inside Altoro Mutual tab

  Scenario: Validate left-side account links
    Then I should see the View Account Summary link
    And I should see the View Recent Transactions link
    And I should see the Transfer Funds link
    And I should see the Search News Articles link

  Scenario: Select an account and click Go
    When I select an account from the dropdown
    And I click the Go button
    Then I should see the Account History page

