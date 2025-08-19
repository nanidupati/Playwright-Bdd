Feature: Validate the OpenMres

  Scenario: Verify successful login
    Given I navigate to login page
    When I enter username "admin" and password "Admin123"
    And I select the location and  login
    Then I should be on the home page

  Scenario: Find the patient record
    Given I navigate to patient record page
    When I search patient
    # Then I select patient Id

  Scenario: Check patient observation
    When I check patient weight
    And  I check patient temarature
    And  I check patient Systolic blood pressure
    And  I check patient Diastolic blood pressure

  Scenario: Add the Visit note
    Given I verify the user user page
    When I select provider
    And I select provider location
    And I select provider Date
    And I confirmed diagnosis 
    And I add clinical Note
    Then I submit it

