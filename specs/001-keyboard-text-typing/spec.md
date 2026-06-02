# Feature Specification: On-Screen Keyboard Text Typing

**Feature Branch**: `001-keyboard-text-typing`

**Created**: 2026-06-02

**Status**: Draft

**Input**: User description: "JIRA K-001 — Create the first version of my program. It must be a keyboard. Everything must work. Text that I pass in must drive my keyboard and show how it clicks." (with README context: a fully functional purple keyboard)

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Type passed text and watch the keys being pressed (Priority: P1)

A user provides a piece of text to the application. The on-screen keyboard then "types" that
text by visually highlighting each corresponding key in sequence, so the user can watch how
the text would be entered key by key.

**Why this priority**: This is the core promise of the first version — the keyboard exists and
demonstrably reacts to the supplied text. Without it there is no product.

**Independent Test**: Enter a short phrase (e.g. "hello"), start the playback, and confirm each
key (h, e, l, l, o) lights up in order and the typed output matches the input.

**Acceptance Scenarios**:

1. **Given** an empty keyboard view, **When** the user submits the text "hi", **Then** the keyboard highlights the `h` key and then the `i` key in order, and the displayed output reads "hi".
2. **Given** text containing a repeated character such as "ll", **When** playback runs, **Then** the same key is highlighted twice in succession.
3. **Given** text containing a space, **When** playback reaches the space, **Then** the space bar is highlighted and a space is added to the output.

---

### User Story 2 - See a fully rendered, functional keyboard (Priority: P2)

A user opens the application and sees a complete on-screen keyboard with all standard keys laid
out and ready, before any text is supplied.

**Why this priority**: The keyboard must be visibly present and complete for the typing demo to
make sense, but it delivers no value on its own without the typing behavior in Story 1.

**Independent Test**: Open the app and confirm every expected key (letters, space, and common
punctuation) is rendered and visually distinct.

**Acceptance Scenarios**:

1. **Given** the application is opened, **When** the keyboard view loads, **Then** all letter keys, the space bar, and basic punctuation keys are visible and arranged in a recognizable layout.
2. **Given** the keyboard is displayed, **When** no text has been submitted yet, **Then** no keys are highlighted and the output area is empty.

---

### User Story 3 - Provide and reset the input text (Priority: P3)

A user can enter text, run the playback, and then clear/replace it to run again with different
text.

**Why this priority**: Convenience for repeated demos; the product is usable without reset by
reloading, so this is the lowest priority for v1.

**Independent Test**: Run playback once, reset, enter new text, and confirm the keyboard replays
cleanly with the new input and the previous output is cleared.

**Acceptance Scenarios**:

1. **Given** a completed playback, **When** the user resets, **Then** the output area is cleared and no keys remain highlighted.
2. **Given** existing text in the input, **When** the user replaces it and runs again, **Then** the keyboard plays back the new text from the start.

### Edge Cases

- What happens when the submitted text is empty? The system performs no key presses and leaves the output empty.
- How does the system handle a character that has no corresponding key (e.g. an emoji or an accented letter not on the layout)? It skips that character without stopping the rest of the playback, and signals that it was skipped.
- What happens with very long text? Playback proceeds through all characters; the experience should remain responsive.
- How are uppercase letters represented when the layout shows lowercase keys? The key for the letter is highlighted and the output preserves the submitted casing.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a complete on-screen keyboard containing, at minimum, all letters (A–Z), the space bar, and common punctuation.
- **FR-002**: System MUST accept a piece of text supplied by the user as the source to be "typed".
- **FR-003**: System MUST visually highlight each key that corresponds to a character in the supplied text, one character at a time, in the same order as the text.
- **FR-004**: System MUST display the accumulated typed output as playback progresses, matching the supplied text (for characters that have a corresponding key).
- **FR-005**: System MUST handle repeated characters by highlighting the same key for each occurrence.
- **FR-006**: System MUST skip characters that have no corresponding key on the keyboard and continue with the remaining characters, indicating which characters were skipped.
- **FR-007**: System MUST allow the user to start playback of the supplied text.
- **FR-008**: System MUST allow the user to clear/reset the input and output so a new text can be played back.
- **FR-009**: System MUST leave no key highlighted and show an empty output before any text is submitted.
- **FR-010**: System MUST treat empty input as a no-op (no highlighting, empty output).

### Key Entities *(include if feature involves data)*

- **Input Text**: The string the user supplies to be typed; an ordered sequence of characters.
- **Key**: A single element of the on-screen keyboard, identified by the character(s) it represents and its position in the layout.
- **Playback**: The ordered process of mapping each input character to a key and highlighting it; tracks current position and accumulated output.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A user can supply text and watch the keyboard highlight the matching keys, with the final output exactly matching the supplied text for all characters that have a key.
- **SC-002**: For a 5-character word, 100% of the corresponding keys are highlighted in the correct order during playback.
- **SC-003**: Each key highlight is perceivable as a distinct step, so a user can follow the typing sequence visually for text up to at least 20 characters.
- **SC-004**: A new user can supply text and trigger a successful playback within 1 minute of opening the application, without instructions.
- **SC-005**: Characters with no matching key are skipped without interrupting playback in 100% of cases.

## Assumptions

- The first version targets a standard QWERTY-style layout with lowercase letter keys, the space bar, and common punctuation; the multiple non-standard layouts mentioned in the README are out of scope for this version.
- Image upload and text extraction (OCR) described in the README are out of scope for this first version; text is supplied directly by the user.
- Input text is primarily Latin characters; characters outside the available keys are skipped rather than transliterated.
- "Clicking" a key is represented as a visual highlight/animation of that key rather than dispatching an actual operating-system keypress.
- A single user interacts with the application locally; multi-user or persistence concerns are out of scope for v1.
