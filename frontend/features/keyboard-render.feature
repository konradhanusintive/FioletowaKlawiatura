Feature: Keyboard rendering
  As a user
  I want to see a complete keyboard when I open the app
  So that I know the keyboard is ready before typing

  Scenario: US2 - Full keyboard renders on load
    Given the application is loaded
    Then all letter keys are visible
    And the space bar is visible
    And no keys are highlighted
    And the output area is empty
