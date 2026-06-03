# Implementation Plan: On-Screen Keyboard Text Typing

**Branch**: `001-keyboard-text-typing` | **Date**: 2026-06-02 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-keyboard-text-typing/spec.md`

## Summary

Deliver the first version of the FioletowaKlawiatura on-screen keyboard. A user supplies a
piece of text; the application renders a complete QWERTY-style keyboard and "types" the text by
highlighting each corresponding key in order while building up the displayed output. Unmapped
characters are skipped (and flagged), repeated characters re-highlight the same key, and the
space bar is highlighted for spaces. The feature is delivered as a React frontend; the typing
logic (text → ordered key-press events) is pure client-side code with no backend dependency in
v1.

## Technical Context

**Language/Version**: JavaScript (ES2022) + React 18 for the frontend; Java 21 for the backend
scaffold (Spring Boot, minimal — see Complexity Tracking).

**Primary Dependencies**: React 18, Vite (dev/build); Jest + React Testing Library (unit);
@cucumber/cucumber (Gherkin BDD); Playwright (e2e). Backend: Spring Boot (health endpoint only).

**Storage**: N/A — no persistence in v1 (single local session, in-memory state only).

**Testing**: Jest at 100% coverage (unit), Cucumber/Gherkin feature files (behavior),
Playwright (end-to-end user journeys).

**Target Platform**: Modern evergreen web browsers (Chromium, Firefox, WebKit), served and run
via Docker containers.

**Project Type**: Web application (frontend + backend), per constitution stack mandate.

**Performance Goals**: Each key highlight is a perceivable discrete step (default ~200ms per
character, configurable); playback of 20+ characters stays smooth; long text (hundreds of
characters) plays back without blocking/freezing the UI thread.

**Constraints**: "Clicking" a key is a visual highlight/animation only — no OS-level keypress is
dispatched; v1 uses a single QWERTY-style lowercase layout with space and common punctuation;
characters with no mapped key are skipped and reported (FR-006); casing is preserved in output
while the (lowercase) key is highlighted.

**Scale/Scope**: Single local user, one keyboard view, one typing-playback flow. Multiple
non-standard layouts and OCR/image upload (README) are explicitly out of scope for v1.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Constitution v1.1.0 gates:

| Principle | Gate | Status |
|-----------|------|--------|
| I. BDD with Gherkin (NON-NEGOTIABLE) | Gherkin feature files authored before implementation | PASS — `frontend/features/*.feature` planned for US1 & US2 (Phase 1) |
| II. 100% Unit Coverage with Jest (NON-NEGOTIABLE) | Jest configured with 100% thresholds | PASS — typing engine, key-map, and layout are pure functions; fully unit-testable |
| III. End-to-End with Playwright | Core journeys covered by Playwright | PASS — e2e for "type passed text" (US1) and "keyboard renders" (US2) |
| IV. Containerized Delivery with Docker | App runs via Docker | PASS — `frontend/Dockerfile`, `backend/Dockerfile`, `docker-compose.yml` |
| V. Stack: React frontend + Java backend; data-driven layouts | React used; Java backend present; layout is data-driven | PARTIAL — see Complexity Tracking (backend not functionally exercised by this feature) |

**Initial evaluation**: PASS with one justified deviation (Java backend not required by the v1
feature logic). See Complexity Tracking.

**Post-design re-evaluation**: PASS — design keeps the layout data-driven (Principle V), the
typing engine is isolated and fully unit-testable (Principle II), Gherkin scenarios drive the
behavior (Principle I), and no new violations were introduced.

## Project Structure

### Documentation (this feature)

```text
specs/001-keyboard-text-typing/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
│   ├── keyboard-layout.schema.md
│   └── typing-engine.contract.md
├── checklists/
│   └── requirements.md  # Spec quality checklist (from /speckit-specify)
└── tasks.md             # Phase 2 output (/speckit-tasks — NOT created here)
```

### Source Code (repository root)

```text
frontend/
├── src/
│   ├── components/
│   │   ├── Keyboard.jsx        # Renders the full keyboard from layout data
│   │   ├── Key.jsx             # Single key; highlighted state
│   │   ├── TextInput.jsx       # Captures the text to type + start control
│   │   └── OutputDisplay.jsx   # Shows accumulated typed output + skipped chars
│   ├── lib/
│   │   ├── layout.js           # Data-driven QWERTY layout definition
│   │   ├── keyMap.js           # Maps a character → key id (or null if unmapped)
│   │   └── typingEngine.js     # text → ordered key-press event sequence
│   ├── App.jsx
│   └── main.jsx
├── features/                   # Cucumber/Gherkin
│   ├── typing.feature          # US1 scenarios
│   ├── keyboard-render.feature # US2 scenarios
│   └── steps/
├── tests/
│   ├── unit/                   # Jest unit tests (100% coverage)
│   └── e2e/                    # Playwright specs
├── jest.config.js              # coverageThreshold = 100% global
├── playwright.config.js
├── package.json
└── Dockerfile

backend/
├── src/main/java/com/fioletowaklawiatura/   # Minimal Spring Boot app (health endpoint)
├── src/test/java/                            # Backend unit tests
├── pom.xml
└── Dockerfile

docker-compose.yml
```

**Structure Decision**: Web-application layout (Option 2) is used to honor the constitution's
React-frontend + Java-backend mandate. All v1 feature logic lives in `frontend/src/lib` (pure,
fully unit-testable) and `frontend/src/components`. The `backend/` module is a minimal scaffold
(health endpoint) so the mandated stack exists and is containerized, but carries no feature
logic in v1.

## Complexity Tracking

> Fill ONLY if Constitution Check has violations that must be justified.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Java backend included though the v1 typing feature is purely client-side | Constitution Principle V mandates a Java backend; including a minimal scaffold now keeps the project compliant and avoids a disruptive retrofit when future features (OCR, layout APIs) need server logic | Shipping frontend-only would violate the constitution's stack mandate and force a larger restructuring later when backend-dependent features (image OCR per README) arrive |
