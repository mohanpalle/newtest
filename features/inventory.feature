Feature: Sauce Demo inventory
  As a signed-in shopper
  I want to add a product to my cart
  So that I can check out later

  Background:
    Given I am on the login page
    When I login as "standard"
    Then I should see the products inventory

  @smoke @cart
  Scenario: Add a backpack to the cart
    When I add "Sauce Labs Backpack" to the cart
    Then the cart badge should show "1"
