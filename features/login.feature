Feature: Sauce Demo login
  As a shopper
  I want to sign in
  So that I can browse products

  @smoke @login
  Scenario: Successful login with a standard user
    Given I am on the login page
    When I login as "standard_user"
    Then I should see the products inventory

  @regression @login
  Scenario: Locked out user cannot sign in
    Given I am on the login page
    When I login as "locked_out_user"
    Then I should see a locked out error
