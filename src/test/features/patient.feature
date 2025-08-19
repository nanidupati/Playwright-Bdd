Feature: Search for a patient in OpenMRS

  Background:
    Given I am on the OpenMRS login page
    When I login as "admin" with password "Admin123" at location "Inpatient Ward"

  Scenario: Search for existing patient
    When I search for patient "10010W"
    Then I should see patient "10010W" in results
