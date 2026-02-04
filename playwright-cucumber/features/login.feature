@login @regression
Feature: Login Functionality

  Background:
    Given I am on the login page

  @smoke
  Scenario: Successful login
    When I login with username "admin" and password "password123"
    Then I should be redirected to the home page

  Scenario: Failed login with invalid credentials
    When I login with username "wrong" and password "wrong"
    Then I should see the error message "Invalid credentials"

  Scenario Outline: Login with different users
    When I login with username "<username>" and password "<password>"
    Then I should see "<result>"

    Examples:
      | username | password    | result                     |
      | admin    | password123 | home page                  |
      | user     | wrongpass   | Invalid credentials        |
      | ""       | password123 | Username is required       |