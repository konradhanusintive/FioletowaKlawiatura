Feature: On-screen keyboard text typing
  As a user
  I want to supply text and watch the keyboard highlight each key
  So that I can see how the text would be typed

  Scenario: TE-2 - Type "hi" highlights keys in order
    Given an empty keyboard with the qwerty layout
    When I build a key press sequence for "hi"
    Then the sequence has 2 press events for "h" and "i" in order

  Scenario: TE-1 - Empty text produces no events
    Given an empty keyboard with the qwerty layout
    When I build a key press sequence for ""
    Then the sequence is empty

  Scenario: TE-3 - Repeated characters highlight same key
    Given an empty keyboard with the qwerty layout
    When I build a key press sequence for "ll"
    Then both events target the same key "key-l"

  Scenario: TE-4 - Space maps to space bar
    Given an empty keyboard with the qwerty layout
    When I build a key press sequence for "a b"
    Then the space event targets "key-space"

  Scenario: TE-5 - Unmapped character is skipped
    Given an empty keyboard with the qwerty layout
    When I build a key press sequence for "a€"
    Then the second event is a skip for "€"

  Scenario: TE-6 - Uppercase preserves char, maps to lowercase key
    Given an empty keyboard with the qwerty layout
    When I build a key press sequence for "Hi"
    Then the first event has char "H" and keyId "key-h"

  Scenario: AO-1 - Empty events yield empty output
    When I accumulate output from no events
    Then the output is empty with no skipped characters

  Scenario: AO-2 - Press events build output with casing
    Given press events for "Hi"
    When I accumulate the output
    Then the output reads "Hi"

  Scenario: AO-3 - Skipped characters are tracked
    Given a press for "a" and a skip for "€"
    When I accumulate the output
    Then the output reads "a€" and skipped contains "€"

  Scenario: US1 - User types "hi" and sees output
    Given the application is loaded
    When the user enters "hi" and starts playback
    Then the output eventually reads "hi"
