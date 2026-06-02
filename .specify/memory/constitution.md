<!--
SYNC IMPACT REPORT
==================
Version change: 1.0.0 → 1.1.0
Bump rationale: MINOR — Principle V and Technology Constraints materially refined to
mandate React as the frontend framework (previously generic JavaScript).

Modified principles:
- V. Defined Technology Stack & Layout Extensibility (frontend: JavaScript → React)

Added sections: none

Removed sections: none

Templates requiring updates:
- ✅ .specify/templates/plan-template.md (Constitution Check gate is generic; compatible)
- ✅ .specify/templates/spec-template.md (Gherkin acceptance scenarios already used; compatible)
- ✅ .specify/templates/tasks-template.md (test tasks supported; BDD/coverage gates apply)

Follow-up TODOs: none
-->

# FioletowaKlawiatura Constitution

## Core Principles

### I. Behavior-Driven Development with Gherkin (NON-NEGOTIABLE)

Every feature MUST be specified using the Cucumber methodology before implementation
begins. Behavior MUST be expressed as Gherkin scenarios (`Given`/`When`/`Then`) that
describe observable outcomes in plain language. Implementation work MUST NOT start until
the corresponding Gherkin scenarios exist and have been reviewed.

**Rationale**: Gherkin scenarios are the single source of truth for expected behavior,
keep specifications readable by non-engineers, and guarantee that every capability maps
to an executable acceptance criterion.

### II. 100% Unit Test Coverage with Jest (NON-NEGOTIABLE)

Every unit of functionality MUST ship with Jest unit tests, and the project MUST maintain
100% code coverage (statements, branches, functions, and lines). A change that lowers
coverage below 100% MUST NOT be merged. Coverage thresholds MUST be enforced in Jest
configuration so the build fails automatically when the bar is not met.

**Rationale**: A hard 100% coverage gate prevents untested code paths from entering the
codebase and makes regressions detectable immediately.

### III. End-to-End Verification with Playwright

User-facing journeys MUST be covered by Playwright end-to-end tests. The core flows —
selecting a keyboard layout, uploading an image, extracting its text, and the keyboard
pressing keys from that text — MUST each have at least one passing Playwright test before
the journey is considered complete.

**Rationale**: Unit tests alone cannot prove the keyboard, OCR, and layout selection work
together in a real browser; Playwright validates the integrated experience users actually
rely on.

### IV. Containerized Delivery with Docker

The application and its services MUST run inside Docker containers. Local development,
testing, and deployment MUST be reproducible via Docker so that "works on my machine" is
never an accepted explanation. Build and run instructions MUST be expressed through
Docker artifacts (Dockerfile / compose) kept in the repository.

**Rationale**: Containerization guarantees consistent environments across the JavaScript
frontend and Java backend and removes environment drift from the failure surface.

### V. Defined Technology Stack & Layout Extensibility

The frontend MUST be implemented in React (JavaScript) and the backend MUST be
implemented in Java. The keyboard MUST be fully functional and support multiple, including non-standard,
layouts that the user can choose from a list. Adding a new keyboard layout MUST NOT
require changes to unrelated features; layouts MUST be data-driven and independently
testable.

**Rationale**: Standardizing on React for the frontend, a fixed backend stack, and a
pluggable layout model keep the codebase coherent while
allowing the keyboard's signature feature — many selectable layouts — to grow safely.

## Technology Constraints

- **Frontend**: React (JavaScript).
- **Backend**: Java.
- **Packaging & Runtime**: Docker for all services.
- **Unit Testing**: Jest, enforced at 100% coverage.
- **Behavior Specification & Acceptance Testing**: Cucumber with Gherkin feature files.
- **End-to-End Testing**: Playwright.
- **Core Capabilities**: Selectable (including non-standard) keyboard layouts; image upload
  with text extraction (OCR); automated key presses driven by the extracted text.

## Development Workflow & Quality Gates

1. Write Gherkin scenarios (Cucumber) for the feature first.
2. Implement the feature against those scenarios.
3. Add Jest unit tests until coverage reaches 100%.
4. Add or update Playwright end-to-end tests for affected user journeys.
5. Ensure all tests pass inside Docker before review.

A change MUST NOT be merged unless: Gherkin scenarios exist for the behavior, Jest
coverage is 100%, relevant Playwright tests pass, and the change runs successfully in its
Docker environment. Reviewers MUST verify each of these gates explicitly.

## Governance

This constitution supersedes all other development practices for FioletowaKlawiatura.
Amendments MUST be proposed in writing, justified, and approved before taking effect, and
each amendment MUST update the version and dates below.

Versioning follows semantic versioning: MAJOR for backward-incompatible governance or
principle removals/redefinitions, MINOR for newly added or materially expanded principles
or sections, and PATCH for clarifications and non-semantic refinements.

All pull requests and reviews MUST verify compliance with the principles above. Any
deviation MUST be documented and justified; unjustified complexity or skipped quality
gates MUST be rejected.

**Version**: 1.1.0 | **Ratified**: 2026-06-02 | **Last Amended**: 2026-06-02
