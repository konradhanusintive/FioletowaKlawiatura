---
description: "Task list for On-Screen Keyboard Text Typing"
---

# Tasks: On-Screen Keyboard Text Typing

**Input**: Design documents from `/specs/001-keyboard-text-typing/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Tests are INCLUDED — the project constitution (v1.1.0) makes them
NON-NEGOTIABLE: Gherkin/Cucumber behavior specs (Principle I), Jest unit tests at 100%
coverage (Principle II), and Playwright e2e (Principle III).

**Organization**: Tasks are grouped by user story. After Setup + Foundational, User Story 1
alone is a shippable MVP.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: US1, US2 (maps to spec.md user stories)

## Path Conventions

Web app (per plan.md): `frontend/` (React 18 + Vite), `backend/` (Java 21 Spring Boot),
`docker-compose.yml` at repo root. Feature logic lives in `frontend/src/lib` and
`frontend/src/components`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and tooling for the mandated stack and quality gates

- [x] T001 Create web-app project structure (`frontend/`, `backend/`, root `docker-compose.yml`) per plan.md
- [x] T002 [P] Initialize React 18 + Vite app in `frontend/` (`frontend/package.json`, `frontend/vite.config.js`, `frontend/src/main.jsx`)
- [x] T003 [P] Initialize minimal Spring Boot (Java 21) backend with a `/health` endpoint in `backend/` (`backend/pom.xml`, `backend/src/main/java/com/fioletowaklawiatura/Application.java`, `HealthController.java`)
- [x] T004 [P] Configure Jest + React Testing Library with `coverageThreshold` global 100% in `frontend/jest.config.js`
- [x] T005 [P] Configure Cucumber (`@cucumber/cucumber`) for Gherkin in `frontend/cucumber.js` and add `test:bdd` script to `frontend/package.json`
- [x] T006 [P] Configure Playwright in `frontend/playwright.config.js` and add `test:e2e` script to `frontend/package.json`
- [x] T007 [P] Configure ESLint + Prettier in `frontend/.eslintrc.cjs` and `frontend/.prettierrc`
- [x] T008 [P] Add `frontend/Dockerfile`, `backend/Dockerfile`, and root `docker-compose.yml` (frontend on 5173, backend on 8080)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared, data-driven layout and base rendering that BOTH user stories depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T009 [P] Define data-driven QWERTY layout data (A–Z, space, common punctuation) in `frontend/src/lib/layout.js` per `contracts/keyboard-layout.schema.md`
- [x] T010 Implement `validateLayout(layout)` (KL-1..KL-4) in `frontend/src/lib/layout.js` (same file as T009)
- [x] T011 [P] Implement `buildCharMap(layout)` (lowercases letters for lookup) in `frontend/src/lib/keyMap.js`
- [x] T012 [P] Create `Key` component (label + `highlighted` prop) in `frontend/src/components/Key.jsx`
- [x] T013 Create `Keyboard` component (renders rows from layout data) in `frontend/src/components/Keyboard.jsx` (depends on T009, T012)
- [x] T014 Create App shell wiring `Keyboard` in `frontend/src/App.jsx` and mount in `frontend/src/main.jsx` (depends on T013)
- [x] T015 [P] Unit tests for layout data + `validateLayout` (KL-1..KL-4) in `frontend/tests/unit/layout.test.js`
- [x] T016 [P] Unit tests for `buildCharMap` in `frontend/tests/unit/keyMap.test.js`
- [x] T017 [P] Unit tests for `Key` and `Keyboard` rendering (full key set from data) in `frontend/tests/unit/keyboard.test.js`

**Checkpoint**: Keyboard renders from data and core modules are unit-tested — stories can begin

---

## Phase 3: User Story 1 - Type passed text and watch the keys being pressed (Priority: P1) 🎯 MVP

**Goal**: User supplies text; the keyboard highlights each corresponding key in order while the
output builds up; repeats re-highlight the same key; spaces hit the space bar; unmapped
characters are skipped and flagged.

**Independent Test**: Enter "hello", start playback, confirm keys h-e-l-l-o highlight in order
and the output reads "hello".

### Tests for User Story 1 (write first; must FAIL before implementation) ⚠️

- [x] T018 [P] [US1] Write Gherkin scenarios (US1 acceptance + TE-1..TE-6, AO-1..AO-3) in `frontend/features/typing.feature`
- [x] T019 [P] [US1] Unit tests for `buildKeyPressSequence` and `accumulateOutput` (TE-1..TE-6, AO-1..AO-3) in `frontend/tests/unit/typingEngine.test.js`
- [x] T020 [P] [US1] Unit tests for the playback scheduler (per-char timing, non-blocking, status transitions) in `frontend/tests/unit/playback.test.js`

### Implementation for User Story 1

- [x] T021 [US1] Implement `buildKeyPressSequence(text, layout)` and `accumulateOutput(events)` in `frontend/src/lib/typingEngine.js` (depends on T011)
- [x] T022 [US1] Implement the playback scheduler (default ~200ms/char, configurable, yields between steps) in `frontend/src/lib/playback.js`
- [x] T023 [P] [US1] Create `TextInput` component (text field + Start control) in `frontend/src/components/TextInput.jsx`
- [x] T024 [P] [US1] Create `OutputDisplay` component (accumulated output + skipped characters) in `frontend/src/components/OutputDisplay.jsx`
- [x] T025 [US1] Wire playback into `frontend/src/App.jsx`: drive key highlighting, accumulate output, and surface skipped characters (depends on T021, T022, T023, T024, T014)
- [x] T026 [US1] Unit tests for `TextInput`, `OutputDisplay`, and App playback wiring (RTL) in `frontend/tests/unit/app.us1.test.js`
- [x] T027 [US1] Implement Cucumber step definitions for `typing.feature` in `frontend/features/steps/typing.steps.js` (depends on T025)
- [x] T028 [US1] Playwright e2e for the typing journey in `frontend/tests/e2e/typing.spec.js` (depends on T025)

**Checkpoint**: User Story 1 is fully functional and independently testable — this is the MVP

---

## Phase 4: User Story 2 - See a fully rendered, functional keyboard (Priority: P2)

**Goal**: On open, a complete keyboard (letters, space, punctuation) is rendered with no key
highlighted and an empty output before any text is submitted.

**Independent Test**: Open the app; confirm every expected key is visible and distinct, no key
is highlighted, and the output area is empty.

### Tests for User Story 2 (write first; must FAIL before implementation) ⚠️

- [x] T029 [P] [US2] Write Gherkin scenarios (US2 acceptance: full render + initial empty state) in `frontend/features/keyboard-render.feature`

### Implementation for User Story 2

- [x] T030 [US2] Ensure initial state in `frontend/src/App.jsx`: no key highlighted and empty output before submission (FR-008/FR-009)
- [x] T031 [US2] Unit tests verifying the complete key set renders and the initial empty/no-highlight state (RTL) in `frontend/tests/unit/app.us2.test.js`
- [x] T032 [US2] Implement Cucumber step definitions for `keyboard-render.feature` in `frontend/features/steps/keyboard-render.steps.js`
- [x] T033 [US2] Playwright e2e for keyboard render + initial state in `frontend/tests/e2e/keyboard-render.spec.js`

**Checkpoint**: User Stories 1 and 2 both work independently

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Theme, backend verification, and full quality-gate validation

- [x] T034 [P] Apply the purple ("fioletowa") keyboard theme/styling in `frontend/src/styles/`
- [x] T035 [P] Backend unit test for the `/health` endpoint in `backend/src/test/java/com/fioletowaklawiatura/HealthControllerTest.java`
- [x] T036 Verify Jest 100% coverage gate passes across all modules (`cd frontend && npm test -- --coverage`)
- [x] T037 Run quickstart.md validation in Docker (`docker compose up --build`, then `test:bdd` and `test:e2e`)
- [x] T038 [P] Update `frontend/README.md` with usage and test instructions

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Setup — BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational — the MVP
- **User Story 2 (Phase 4)**: Depends on Foundational — independent of US1
- **Polish (Phase 5)**: Depends on the user stories being implemented

### User Story Dependencies

- **US1 (P1)**: Needs Foundational only (rendered keyboard + layout/char map). No dependency on US2.
- **US2 (P2)**: Needs Foundational only. Independent of US1 (verifies render + initial state).

### Within Each User Story

- Gherkin scenarios and unit tests are written first and MUST fail before implementation
- `typingEngine` and `playback` (logic) before App wiring; components before wiring
- Step definitions and Playwright e2e after the App wiring is in place

### Parallel Opportunities

- All Setup tasks marked [P] (T002–T008) can run together after T001
- Foundational [P] tasks: T009/T011/T012 (then T013→T014); tests T015/T016/T017 in parallel
- US1: T018/T019/T020 (tests) in parallel; later T023/T024 (components) in parallel
- US1 and US2 can be built in parallel by different developers once Foundational is done

---

## Parallel Example: User Story 1

```bash
# Author tests first, together:
Task: "Write Gherkin scenarios in frontend/features/typing.feature"
Task: "Unit tests for typingEngine in frontend/tests/unit/typingEngine.test.js"
Task: "Unit tests for playback scheduler in frontend/tests/unit/playback.test.js"

# Then build the independent components together:
Task: "Create TextInput component in frontend/src/components/TextInput.jsx"
Task: "Create OutputDisplay component in frontend/src/components/OutputDisplay.jsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: type "hello", confirm key highlighting + output; run unit/BDD/e2e
5. Deploy/demo the MVP via Docker

### Incremental Delivery

1. Setup + Foundational → keyboard renders from data
2. Add US1 → typing playback works → MVP demo
3. Add US2 → explicit render + initial-state guarantees verified
4. Polish → purple theme, backend health test, 100% coverage + Docker validation

---

## Notes

- [P] = different files, no dependencies
- Constitution gates are non-negotiable: Gherkin first, Jest 100% coverage, Playwright e2e, runs in Docker
- Verify tests fail before implementing
- Commit after each task or logical group
